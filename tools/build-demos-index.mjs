// Generates index.html (the index of every demo page) from tools/pages.json.
//   node tools/build-demos-index.mjs
// It also lists any *.html in the repo that pages.json does not mention, so
// new pages get noticed. pages.json is hand-maintained: edit titles/descs there.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const root = path.resolve( path.dirname( new URL( import.meta.url ).pathname.replace( /^\/([A-Za-z]:)/, "$1" ) ), ".." );
const manifest = JSON.parse( fs.readFileSync( path.join( root, "tools/pages.json" ), "utf8" ) );

// --- find html files the manifest doesn't know about
const known = new Set( manifest.groups.flatMap( g => g.pages.map( p => p.path ) ) );
const ignore = /node_modules|hardware\/fpga|\.trash|AI\/Claud-backup|AI\.temp/;
let all = [];
try {
	const out = execSync( "git ls-files && git ls-files --others --exclude-standard", { cwd: root, encoding: "utf8" } );
	all = out.split( /\r?\n/ ).filter( f => /\.html?$/i.test( f ) && !ignore.test( f ) );
} catch( e ) { console.warn( "git listing failed:", e.message ); }
const missing = all.filter( f => !known.has( f ) && f !== "index.html" );
if( missing.length ) {
	console.log( "Pages not in tools/pages.json (add them, or put them in the 'ignore' list there):" );
	for( const f of missing ) if( !manifest.ignore?.includes( f ) ) console.log( "  " + f );
}
for( const g of manifest.groups ) for( const p of g.pages )
	if( !fs.existsSync( path.join( root, p.path ) ) ) console.warn( "missing file:", p.path );

// --- emit
const esc = s => String( s ?? "" ).replace( /&/g, "&amp;" ).replace( /</g, "&lt;" ).replace( /"/g, "&quot;" );
const href = p => p.split( "/" ).map( encodeURIComponent ).join( "/" );
const slug = s => s.toLowerCase().replace( /[^a-z0-9]+/g, "-" ).replace( /^-|-$/g, "" );

let body = "";
let toc = "";
for( const g of manifest.groups ) {
	const id = slug( g.name );
	toc += `<a href="#${ id }">${ esc( g.name ) }</a> <span class="n">${ g.pages.length }</span>\n`;
	body += `<section id="${ id }"><h2>${ esc( g.name ) }</h2>\n`;
	if( g.desc ) body += `<p class="gdesc">${ esc( g.desc ) }</p>\n`;
	if( g.docs?.length ) body += `<p class="docs">Notes: ${ g.docs.map( d => `<a href="${ href( d ) }">${ esc( d ) }</a>` ).join( " · " ) }</p>\n`;
	body += `<ul>\n`;
	for( const p of g.pages ) {
		const flags = [];
		if( /\(scratch\/test\)|\(broken\)/i.test( p.desc ) ) flags.push( "scratch" );
		if( /\(duplicate of /i.test( p.desc ) ) flags.push( "dup" );
		body += `<li class="${ flags.join( " " ) }" data-text="${ esc( ( p.title + " " + p.desc + " " + p.path ).toLowerCase() ) }">` +
			`<a href="${ href( p.path ) }">${ esc( p.title ) }</a> <span class="path">${ esc( p.path ) }</span>` +
			( p.desc ? `<div class="desc">${ esc( p.desc ) }</div>` : "" ) + `</li>\n`;
	}
	body += `</ul></section>\n`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>STFRPhysics demos</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin:0; background:#111; color:#ddd; font:15px/1.4 system-ui, sans-serif; }
  header { position:sticky; top:0; background:#1a1a1a; border-bottom:1px solid #333; padding:10px 16px; display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
  header h1 { font-size:18px; margin:0 12px 0 0; }
  header input { background:#000; color:#ddd; border:1px solid #444; padding:4px 8px; width:260px; }
  header label { color:#aaa; font-size:13px; }
  nav { padding:8px 16px; border-bottom:1px solid #333; font-size:13px; line-height:2; }
  nav a { color:#8cf; text-decoration:none; margin-right:4px; }
  nav .n { color:#666; margin-right:14px; }
  main { padding:8px 16px 60px; max-width:1100px; }
  h2 { margin:28px 0 4px; font-size:18px; border-bottom:1px solid #333; padding-bottom:2px; }
  .gdesc { color:#aaa; margin:2px 0 6px; }
  .docs { color:#888; font-size:13px; margin:0 0 6px; }
  .docs a { color:#8cf; }
  ul { list-style:none; padding:0; margin:0; }
  li { padding:5px 0; border-bottom:1px dotted #2a2a2a; }
  li a { color:#9cf; font-weight:600; text-decoration:none; }
  li a:hover { text-decoration:underline; }
  .path { color:#666; font-size:12px; font-family:ui-monospace, monospace; margin-left:8px; }
  .desc { color:#bbb; font-size:13px; }
  li.scratch { opacity:.55; }
  li.dup { opacity:.7; }
  body.hide-scratch li.scratch, body.hide-scratch li.dup { display:none; }
  li.hidden { display:none !important; }
  section.empty { display:none; }
</style>
</head>
<body class="hide-scratch">
<header>
  <h1>STFRPhysics demos</h1>
  <input id="q" type="search" placeholder="filter…" autofocus>
  <label><input id="showScratch" type="checkbox"> show scratch/duplicate pages</label>
  <a href="https://github.com/d3x0r/STFRPhysics" style="color:#8cf;font-size:13px">repository</a>
</header>
<nav>${ toc }</nav>
<main>
${ body }
</main>
<script>
const q = document.getElementById( "q" ), sc = document.getElementById( "showScratch" );
function apply() {
	const t = q.value.trim().toLowerCase().split( /\\s+/ ).filter( Boolean );
	document.querySelectorAll( "li" ).forEach( li => {
		const s = li.dataset.text || "";
		li.classList.toggle( "hidden", !t.every( w => s.includes( w ) ) );
	} );
	document.querySelectorAll( "section" ).forEach( s =>
		s.classList.toggle( "empty", ![ ...s.querySelectorAll( "li" ) ].some( li => li.offsetParent !== null ) ) );
}
q.addEventListener( "input", apply );
sc.addEventListener( "change", () => { document.body.classList.toggle( "hide-scratch", !sc.checked ); apply(); } );
</script>
</body>
</html>
`;
fs.writeFileSync( path.join( root, "index.html" ), html );
console.log( "wrote index.html:", manifest.groups.reduce( ( n, g ) => n + g.pages.length, 0 ), "pages in", manifest.groups.length, "groups" );
