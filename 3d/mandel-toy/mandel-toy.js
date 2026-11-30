// Mandel Toy - browser port of sack/src/games/mandel_toy/mandeltoy.c
// Renders the Mandelbrot set from a per-sample escape-depth buffer and, for a
// selected point c, probes the neighbourhood of c by stepping the parameter in
// small increments and recomputing the escape depth at each step.
import * as THREE from "../src/three.js/three.module.js";

// ---------------------------------------------------------------- iteration
// Mirrors IsInfinite2(): z0 = 0, z <- z^2 + c.
// kind: 0 = escaped (|z|>R), 1 = converged (step delta == 0), 2 = bounded (hit max).
function escapeDepth( cr, ci, maxIter, R2 ) {
	let x = 0, y = 0, iter = 0;
	while( x*x + y*y <= R2 && iter < maxIter ) {
		const xt = x*x - y*y + cr;
		const yt = 2*x*y + ci;
		const dx = xt - x, dy = yt - y;
		if( iter > 1 && ( dx*dx + dy*dy ) === 0 ) return { iter, kind:1 };
		x = xt; y = yt; iter++;
	}
	return { iter, kind: iter < maxIter ? 0 : 2 };
}

// Mirrors GLDrawInfinite2(): the orbit of 0 under c, with the loose escape
// radius (2*100) and the "delta shrank/grew too fast" stopping rules.
function orbit( cr, ci, maxIter ) {
	const pts = [];
	let x = 0, y = 0, iter = 0, lastDelta = 0;
	const R2 = 4 * 100 * 100;
	while( x*x + y*y <= R2 && iter < maxIter ) {
		const xt = x*x - y*y + cr;
		const yt = 2*x*y + ci;
		const dx = xt - x, dy = yt - y;
		const delta = dx*dx + dy*dy;
		if( iter > 100 ) {
			if( delta === 0 ) break;
			if( lastDelta / delta < 0.01 ) break;
			if( lastDelta / delta > 2 ) break;
		}
		lastDelta = delta;
		pts.push( xt, yt );
		x = xt; y = yt; iter++;
	}
	return pts;
}

// ---------------------------------------------------------------- view state
const view = {
	xorg: -0.5, yorg: 0.0,   // complex coordinate at the centre of the canvas
	scale: 1.0,              // as in the original: 4*scale complex units across the height
	maxIter: 300,
	escapeR: 2,
	guides: true,
	autoScale: false,
	selected: null,          // {cr,ci}
	step: 0.002,
	halfN: 20,
	dirDeg: 0,
	zscale: 1,
	showOrbit: true,
};

const $ = id => document.getElementById( id );
const setPane = $( "setPane" );
const probePane = $( "probePane" );
const walkCanvas = $( "walkCanvas" );
const readout = $( "readout" );
const status = $( "status" );

// ---------------------------------------------------------------- set view (three.js, orthographic, pixel space)
const setRenderer = new THREE.WebGLRenderer( { antialias:true } );
setPane.insertBefore( setRenderer.domElement, setPane.firstChild );
const setScene = new THREE.Scene();
const setCamera = new THREE.OrthographicCamera( 0, 1, 0, 1, -10, 10 );
setCamera.position.z = 5;

let W = 1, H = 1;
let depth = new Int32Array( 1 );     // escape iteration per pixel
let kind = new Uint8Array( 1 );      // 0 escaped, 1 converged, 2 bounded
let pixels = new Uint8Array( 4 );
let texture = null;
let plane = null;
let computeRow = 0;                  // progressive render cursor
let observedMax = 1, observedMaxPending = 1;

function pixelSize() { return view.scale * 4.0 / H; }
function pixToComplex( px, py ) {
	const ps = pixelSize();
	return { cr: ( px - W/2 ) * ps + view.xorg, ci: -( py - H/2 ) * ps + view.yorg };
}
function complexToPix( cr, ci ) {
	const ps = pixelSize();
	return { x: ( cr - view.xorg ) / ps + W/2, y: -( ci - view.yorg ) / ps + H/2 };
}

function resizeSet() {
	W = Math.max( 1, setPane.clientWidth );
	H = Math.max( 1, setPane.clientHeight );
	setRenderer.setSize( W, H, false );
	setCamera.right = W; setCamera.bottom = H;
	setCamera.updateProjectionMatrix();
	depth = new Int32Array( W*H );
	kind = new Uint8Array( W*H );
	pixels = new Uint8Array( W*H*4 );
	if( texture ) texture.dispose();
	texture = new THREE.DataTexture( pixels, W, H, THREE.RGBAFormat );
	texture.flipY = true;
	texture.magFilter = texture.minFilter = THREE.NearestFilter;
	texture.colorSpace = THREE.NoColorSpace;
	if( plane ) { setScene.remove( plane ); plane.geometry.dispose(); plane.material.dispose(); }
	plane = new THREE.Mesh( new THREE.PlaneGeometry( W, H ), new THREE.MeshBasicMaterial( { map: texture, side: THREE.DoubleSide } ) );
	plane.position.set( W/2, H/2, 0 );
	setScene.add( plane );
	restartCompute();
}

function restartCompute() {
	computeRow = 0;
	observedMaxPending = 1;
}

// Colour rule from Render(): blue = escaped depth, red = converged depth, dim green = bounded.
function colorFor( iter, k, out, o ) {
	const denom = view.autoScale ? observedMax : view.maxIter;
	const v = Math.min( 255, ( iter * 255 / denom ) | 0 );
	if( k === 0 ) { out[o] = 0; out[o+1] = 0; out[o+2] = v; }
	else if( k === 1 ) { out[o] = v; out[o+1] = 0; out[o+2] = 0; }
	else { out[o] = 0; out[o+1] = 32; out[o+2] = 0; }
	out[o+3] = 255;
}
function blend( out, o, r, g, b, amt ) {
	out[o]   += ( ( r - out[o] ) * amt ) | 0;
	out[o+1] += ( ( g - out[o+1] ) * amt ) | 0;
	out[o+2] += ( ( b - out[o+2] ) * amt ) | 0;
}
// Guide rings/axes from the original (the "point pair" radii noted in Render()).
function applyGuides( cr, ci, out, o ) {
	const unity = cr*cr + ci*ci;
	const offs = ( cr + 0.123 )*( cr + 0.123 ) + ci*ci;
	if( unity < 0.564 && unity >= 0.562 ) blend( out, o, 255,255,255, 0.25 );
	else if( offs < 0.422 && offs >= 0.420 ) blend( out, o, 255,255,255, 0.25 );
	else if( unity < 1.001 && unity >= 0.999 ) blend( out, o, 255,255,255, 0.54 );
	else if( unity < 1.564 && unity >= 1.562 ) blend( out, o, 255,255,255, 0.25 );
	else if( unity < 1.868 && unity >= 1.866 ) blend( out, o, 255,255,255, 0.25 );
	else if( cr >= -0.125 && cr <= -0.122 ) blend( out, o, 0,0,255, 0.25 );
	else if( cr >= -0.001 && cr <= 0.001 ) blend( out, o, 0,255,0, 0.25 );
	else if( ci >= -0.001 && ci <= 0.001 ) blend( out, o, 255,128,0, 0.25 );
}

// Compute rows for up to `budgetMs`, writing depth/kind and the colour buffer.
function computeSome( budgetMs ) {
	if( computeRow >= H ) return false;
	const t0 = performance.now();
	const R2 = view.escapeR * view.escapeR;
	const ps = pixelSize();
	while( computeRow < H && performance.now() - t0 < budgetMs ) {
		const py = computeRow;
		const ci = -( py - H/2 ) * ps + view.yorg;
		for( let px = 0; px < W; px++ ) {
			const cr = ( px - W/2 ) * ps + view.xorg;
			const r = escapeDepth( cr, ci, view.maxIter, R2 );
			const i = py*W + px;
			depth[i] = r.iter; kind[i] = r.kind;
			if( r.kind !== 2 && r.iter > observedMaxPending ) observedMaxPending = r.iter;
			colorFor( r.iter, r.kind, pixels, i*4 );
			if( view.guides ) applyGuides( cr, ci, pixels, i*4 );
		}
		computeRow++;
	}
	texture.needsUpdate = true;
	if( computeRow >= H ) {
		observedMax = observedMaxPending;
		if( view.autoScale ) recolor();
	}
	status.textContent = computeRow < H
		? `computing ${ ( 100*computeRow/H ) | 0 }%`
		: `centre ${ view.xorg.toPrecision(8) } ${ view.yorg >= 0 ? "+" : "-" } ${ Math.abs(view.yorg).toPrecision(8) }i   px = ${ ps.toExponential(3) }   max depth seen ${ observedMax }`;
	return true;
}

// Recolour from the stored depth buffer only (no re-iteration).
function recolor() {
	const ps = pixelSize();
	for( let py = 0; py < computeRow; py++ ) {
		const ci = -( py - H/2 ) * ps + view.yorg;
		for( let px = 0; px < W; px++ ) {
			const i = py*W + px;
			colorFor( depth[i], kind[i], pixels, i*4 );
			if( view.guides ) applyGuides( ( px - W/2 ) * ps + view.xorg, ci, pixels, i*4 );
		}
	}
	texture.needsUpdate = true;
}

// Overlay: orbit of the selected point + marker, drawn in pixel space above the plane.
const overlay = new THREE.Group();
setScene.add( overlay );
let orbitLine = null, marker = null;
function updateOverlay() {
	overlay.clear();
	if( orbitLine ) { orbitLine.geometry.dispose(); orbitLine = null; }
	if( !view.selected ) return;
	const { cr, ci } = view.selected;
	const p = complexToPix( cr, ci );
	// marker: small cross
	const mk = new THREE.BufferGeometry().setFromPoints( [
		new THREE.Vector3( p.x-8, p.y, 1 ), new THREE.Vector3( p.x+8, p.y, 1 ),
		new THREE.Vector3( p.x, p.y-8, 1 ), new THREE.Vector3( p.x, p.y+8, 1 ),
	] );
	marker = new THREE.LineSegments( mk, new THREE.LineBasicMaterial( { color: 0xffff00 } ) );
	overlay.add( marker );
	if( !view.showOrbit ) return;
	const pts = orbit( cr, ci, view.maxIter );
	const n = pts.length/2;
	if( n < 2 ) return;
	const pos = new Float32Array( n*3 ), col = new Float32Array( n*3 );
	for( let i = 0; i < n; i++ ) {
		const q = complexToPix( pts[2*i], pts[2*i+1] );
		pos[3*i] = q.x; pos[3*i+1] = q.y; pos[3*i+2] = 1;
		// white -> magenta with iteration, as ColorAverage(WHITE, MAGENTA, iteration, max)
		const t = i / n;
		col[3*i] = 1; col[3*i+1] = 1 - t; col[3*i+2] = 1;
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute( "position", new THREE.BufferAttribute( pos, 3 ) );
	g.setAttribute( "color", new THREE.BufferAttribute( col, 3 ) );
	orbitLine = new THREE.Line( g, new THREE.LineBasicMaterial( { vertexColors: true } ) );
	overlay.add( orbitLine );
}

// ---------------------------------------------------------------- probe view (three.js, perspective)
const probeRenderer = new THREE.WebGLRenderer( { antialias:true } );
probePane.appendChild( probeRenderer.domElement );
const probeScene = new THREE.Scene();
const probeCamera = new THREE.PerspectiveCamera( 45, 1, 0.01, 100 );
const probeCam = { az: 0, el: 0.35, dist: 7 };
const probeGroup = new THREE.Group();
probeScene.add( probeGroup );

function resizeProbe() {
	const w = Math.max( 1, probePane.clientWidth ), h = Math.max( 1, probePane.clientHeight );
	probeRenderer.setSize( w, h, false );
	probeCamera.aspect = w/h;
	probeCamera.updateProjectionMatrix();
}
function placeProbeCamera() {
	const { az, el, dist } = probeCam;
	probeCamera.position.set( dist*Math.cos(el)*Math.sin(az), dist*Math.cos(el)*Math.cos(az), dist*Math.sin(el) );
	probeCamera.up.set( 0, 0, 1 );
	probeCamera.lookAt( 0, 0, view.zscale );
}

// The 3D pane: the selected point's orbit with iteration as height (tip it with a drag).
// Plus the walk: samples at c + k*ds*(cos dir, sin dir), k = 0..2N, as a bar chart.
let walk = [];
let probeMax = 1;   // deepest escape depth in the current probe grid (height scale)
function updateProbe() {
	probeGroup.clear();
	walk = [];
	if( !view.selected ) { readout.textContent = "click a point…"; drawWalk(); return; }
	const { cr, ci } = view.selected;
	const N = view.halfN, ds = view.step;
	const R2 = view.escapeR*view.escapeR;
	// --- 3D orbit of the single point, as GLDrawInfinite2 drew it: x,y = z_n, z = iteration.
	// Drag the view to tip it over and see how the iterates stack up.
	const pts = orbit( cr, ci, view.maxIter );
	const n = pts.length / 2;
	const zstep = n > 1 ? ( 2 * view.zscale ) / n : 0;   // whole orbit spans 2*zscale in height
	// floor guides: escape circle |z| = R, unit circle, axes, and c itself
	const ring = ( r, color ) => {
		const v = [];
		for( let i = 0; i <= 96; i++ ) v.push( new THREE.Vector3( r*Math.cos( i*Math.PI/48 ), r*Math.sin( i*Math.PI/48 ), 0 ) );
		return new THREE.Line( new THREE.BufferGeometry().setFromPoints( v ), new THREE.LineBasicMaterial( { color } ) );
	};
	probeGroup.add( ring( view.escapeR, 0x555555 ), ring( 1, 0x333333 ) );
	probeGroup.add( new THREE.LineSegments( new THREE.BufferGeometry().setFromPoints( [
		new THREE.Vector3( -view.escapeR,0,0 ), new THREE.Vector3( view.escapeR,0,0 ),
		new THREE.Vector3( 0,-view.escapeR,0 ), new THREE.Vector3( 0,view.escapeR,0 ) ] ),
		new THREE.LineBasicMaterial( { color:0x333333 } ) ) );
	// c marker: a pin at the parameter point
	probeGroup.add( new THREE.Line( new THREE.BufferGeometry().setFromPoints( [ new THREE.Vector3( cr, ci, 0 ), new THREE.Vector3( cr, ci, 2*view.zscale ) ] ),
		new THREE.LineBasicMaterial( { color:0xffff00 } ) ) );
	if( n > 0 ) {
		const pos = new Float32Array( ( n+1 )*3 ), col = new Float32Array( ( n+1 )*3 );
		pos[0] = 0; pos[1] = 0; pos[2] = 0; col[0] = col[1] = col[2] = 1;   // z0 = 0
		for( let i = 0; i < n; i++ ) {
			const o = ( i+1 )*3;
			pos[o] = pts[2*i]; pos[o+1] = pts[2*i+1]; pos[o+2] = ( i+1 ) * zstep;
			const t = ( i+1 ) / n;                 // white -> magenta with iteration
			col[o] = 1; col[o+1] = 1 - t; col[o+2] = 1;
		}
		const g = new THREE.BufferGeometry();
		g.setAttribute( "position", new THREE.BufferAttribute( pos, 3 ) );
		g.setAttribute( "color", new THREE.BufferAttribute( col, 3 ) );
		probeGroup.add( new THREE.Line( g, new THREE.LineBasicMaterial( { vertexColors:true } ) ) );
		probeGroup.add( new THREE.Points( g, new THREE.PointsMaterial( { vertexColors:true, size:4, sizeAttenuation:false } ) ) );
		// drop lines from each iterate to the floor, so the stacking reads when tipped
		const dpos = new Float32Array( n*6 );
		for( let i = 0; i < n; i++ ) {
			dpos[6*i] = pts[2*i]; dpos[6*i+1] = pts[2*i+1]; dpos[6*i+2] = 0;
			dpos[6*i+3] = pts[2*i]; dpos[6*i+4] = pts[2*i+1]; dpos[6*i+5] = ( i+1 ) * zstep;
		}
		const dg = new THREE.BufferGeometry();
		dg.setAttribute( "position", new THREE.BufferAttribute( dpos, 3 ) );
		probeGroup.add( new THREE.LineSegments( dg, new THREE.LineBasicMaterial( { color:0x224466, transparent:true, opacity:0.5 } ) ) );
	}
	// --- the walk: c + k*ds*(cos dir, sin dir); shown in the 2D bar chart and readout
	const a = view.dirDeg * Math.PI/180, ux = Math.cos(a), uy = Math.sin(a);
	let localMax = 1;
	for( let k = 0; k <= 2*N; k++ ) {
		const pr = cr + k*ds*ux, pi = ci + k*ds*uy;
		const r = escapeDepth( pr, pi, view.maxIter, R2 );
		walk.push( { k, cr:pr, ci:pi, iter:r.iter, kind:r.kind } );
		if( r.kind !== 2 && r.iter > localMax ) localMax = r.iter;
	}
	probeMax = localMax;
	drawWalk();
	// text readout
	const kn = [ "escaped", "converged", "bounded" ];
	const centre = walk[0];
	let txt = `c = ${ cr.toPrecision(10) } ${ ci >= 0 ? "+" : "-" } ${ Math.abs(ci).toPrecision(10) }i   depth ${ centre.iter } (${ kn[centre.kind] })\n`;
	txt += `walk ${ view.dirDeg }°, step ${ ds }:\n`;
	let last = null, runStart = 0;
	for( let k = 0; k < walk.length; k++ ) {
		const w = walk[k];
		const key = w.iter + ":" + w.kind;
		if( key !== last ) {
			if( last !== null ) txt += `  k ${ runStart }${ k-1 > runStart ? "-" + (k-1) : "" }: depth ${ walk[runStart].iter } ${ kn[walk[runStart].kind] }\n`;
			last = key; runStart = k;
		}
	}
	txt += `  k ${ runStart }${ walk.length-1 > runStart ? "-" + (walk.length-1) : "" }: depth ${ walk[runStart].iter } ${ kn[walk[runStart].kind] }\n`;
	readout.textContent = txt;
}

// Bar chart of depth along the walk.
function drawWalk() {
	const c = walkCanvas, ctx = c.getContext( "2d" );
	c.width = c.clientWidth; c.height = c.clientHeight;
	ctx.fillStyle = "#000"; ctx.fillRect( 0, 0, c.width, c.height );
	if( !walk.length ) return;
	const n = walk.length, bw = c.width / n, top = 14;
	for( let k = 0; k < n; k++ ) {
		const w = walk[k];
		const h = ( w.kind === 2 ? 1 : Math.min( 1, w.iter / probeMax ) ) * ( c.height - top - 2 );
		const v = Math.min( 255, ( w.iter*255/probeMax ) | 0 );
		ctx.fillStyle = w.kind === 0 ? `rgb(60,60,${ 80 + ( v*175/255 | 0 ) })` : w.kind === 1 ? `rgb(${ 80 + ( v*175/255 | 0 ) },40,40)` : "rgb(0,90,0)";
		ctx.fillRect( k*bw, c.height - h, Math.max( 1, bw-1 ), h );
	}
	ctx.fillStyle = "#ddd"; ctx.font = "11px monospace";
	ctx.fillText( `depth along walk (k=0 at c, each bar +${ view.step }; full height = depth ${ probeMax })`, 4, 11 );
}

// ---------------------------------------------------------------- interaction: set view
let dragBtn = -1, dragX = 0, dragY = 0;
const cv = setRenderer.domElement;
cv.addEventListener( "contextmenu", e => e.preventDefault() );
cv.addEventListener( "mousedown", e => { dragBtn = e.button; dragX = e.clientX; dragY = e.clientY; } );
window.addEventListener( "mousemove", e => {
	if( dragBtn !== 2 ) return;
	const dx = e.clientX - dragX, dy = e.clientY - dragY;
	const ps = pixelSize();
	view.xorg -= dx * ps; view.yorg += dy * ps;
	dragX = e.clientX; dragY = e.clientY;
	restartCompute(); updateOverlay();
} );
window.addEventListener( "mouseup", e => {
	if( dragBtn === 0 && e.target === cv ) {
		const rect = cv.getBoundingClientRect();
		const px = e.clientX - rect.left, py = e.clientY - rect.top;
		if( e.shiftKey ) zoomAt( px, py, 0.7 );           // original: shift+click zooms in 30%
		else if( e.ctrlKey ) zoomAt( px, py, 1/0.7 );     // original zoomed out by 1%; made symmetric
		else selectAt( px, py );
	}
	dragBtn = -1;
} );
cv.addEventListener( "wheel", e => {
	e.preventDefault();
	const rect = cv.getBoundingClientRect();
	zoomAt( e.clientX - rect.left, e.clientY - rect.top, e.deltaY > 0 ? 1.25 : 0.8 );
}, { passive:false } );

function zoomAt( px, py, factor ) {
	const c = pixToComplex( px, py );
	view.scale *= factor;
	const c2 = pixToComplex( px, py );
	view.xorg += c.cr - c2.cr; view.yorg += c.ci - c2.ci;
	restartCompute(); updateOverlay();
}
function selectAt( px, py ) {
	view.selected = pixToComplex( px, py );
	updateOverlay(); updateProbe();
}

// ---------------------------------------------------------------- interaction: probe view
let pDrag = false, pX = 0, pY = 0;
const pcv = probeRenderer.domElement;
pcv.addEventListener( "mousedown", e => { pDrag = true; pX = e.clientX; pY = e.clientY; } );
window.addEventListener( "mousemove", e => {
	if( !pDrag ) return;
	probeCam.az += ( e.clientX - pX ) * 0.01;
	probeCam.el = Math.min( 1.55, Math.max( -1.55, probeCam.el + ( e.clientY - pY ) * 0.01 ) );
	pX = e.clientX; pY = e.clientY;
} );
window.addEventListener( "mouseup", () => pDrag = false );
pcv.addEventListener( "wheel", e => { e.preventDefault(); probeCam.dist *= e.deltaY > 0 ? 1.1 : 0.9; }, { passive:false } );

// ---------------------------------------------------------------- controls
function bindNumber( id, key, after ) {
	const el = $( id ); el.value = view[key];
	el.addEventListener( "change", () => { const v = parseFloat( el.value ); if( isFinite(v) ) { view[key] = v; after(); } } );
}
function bindCheck( id, key, after ) {
	const el = $( id ); el.checked = view[key];
	el.addEventListener( "change", () => { view[key] = el.checked; after(); } );
}
bindNumber( "maxIter", "maxIter", () => { restartCompute(); updateOverlay(); updateProbe(); } );
bindNumber( "escapeR", "escapeR", () => { restartCompute(); updateProbe(); } );
bindCheck( "guides", "guides", recolor );
bindCheck( "autoScale", "autoScale", recolor );
bindCheck( "showOrbit", "showOrbit", updateOverlay );
bindNumber( "step", "step", updateProbe );
bindNumber( "halfN", "halfN", () => { view.halfN = Math.max( 1, Math.min( 80, view.halfN|0 ) ); updateProbe(); } );
$( "dir" ).addEventListener( "input", e => { view.dirDeg = +e.target.value; $( "dirVal" ).textContent = view.dirDeg; updateProbe(); } );
$( "zscale" ).addEventListener( "input", e => { view.zscale = +e.target.value; updateProbe(); } );
$( "reset" ).addEventListener( "click", () => { view.xorg = -0.5; view.yorg = 0; view.scale = 1; restartCompute(); updateOverlay(); } );

// ---------------------------------------------------------------- main loop
function onResize() { resizeSet(); resizeProbe(); updateOverlay(); drawWalk(); }
window.addEventListener( "resize", onResize );
onResize();

function frame() {
	computeSome( 30 );
	setRenderer.render( setScene, setCamera );
	placeProbeCamera();
	probeRenderer.render( probeScene, probeCamera );
	requestAnimationFrame( frame );
}
frame();
