import {aberration, RealTime2a, params } from '../relativistic.util.js';

const controls = {
  velocity: document.getElementById('velocity'),
  radius: document.getElementById('radius'),
  samples: document.getElementById('samples'),
  velocityLabel: document.getElementById('velocityValue'),
  radiusLabel: document.getElementById('radiusValue'),
  samplesLabel: document.getElementById('samplesValue'),
};

const canvasPropagation = document.getElementById('propagationOnly');
const canvasAberration = document.getElementById('withAberration');
const ctxPropagation = canvasPropagation.getContext('2d');
const ctxAberration = canvasAberration.getContext('2d');

const observer = { x: 0, y: 0, z: 0 };
const observerVelocity = { x: 0, y: 0, z: 0 };
const starOrigin = { x: 0, y: 0, z: 14 };
const focal = 1.6;

params.C = 1;
params.lengthContract = true;

function normalize(v) {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function dot(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function contractOffset(ofs, V) {
  const C = params.C;
  const vv = dot(V, V);
  if (vv < 1e-8) return { ...ofs };
  const vLen = Math.sqrt(vv);
  const lc = vLen < C ? Math.sqrt(C * C - vv) / (C * C) : Math.sqrt(vv - C * C) / (C * C);
  const along = dot(ofs, V) / vLen;
  return {
    x: ofs.x - (V.x * along / vLen) * (1 - lc),
    y: ofs.y - (V.y * along / vLen) * (1 - lc),
    z: ofs.z - (V.z * along / vLen) * (1 - lc),
  };
}

function addToImage(image, x, y, value) {
  const w = image.width;
  const h = image.height;
  const xi = Math.round(x);
  const yi = Math.round(y);
  for (let oy = -1; oy <= 1; oy++) {
    for (let ox = -1; ox <= 1; ox++) {
      const xx = xi + ox;
      const yy = yi + oy;
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      const idx = (yy * w + xx) * 4;
      const weight = ox === 0 && oy === 0 ? 1 : 0.35;
      image.data[idx] += value * weight;
      image.data[idx + 1] += value * weight * 0.9;
      image.data[idx + 2] += value * weight * 0.6;
      image.data[idx + 3] = 255;
    }
  }
}

function tonemap(image) {
  for (let i = 0; i < image.data.length; i += 4) {
    image.data[i] = 255 * (1 - Math.exp(-image.data[i] / 85));
    image.data[i + 1] = 255 * (1 - Math.exp(-image.data[i + 1] / 85));
    image.data[i + 2] = 255 * (1 - Math.exp(-image.data[i + 2] / 85));
    if (image.data[i + 3] === 0 && (image.data[i] + image.data[i + 1] + image.data[i + 2]) > 0) {
      image.data[i + 3] = 255;
    }
  }
}

function projectPoint(p, width) {
  return {
    x: (p.x / p.z) * focal * width * 0.5,
    y: -(p.y / p.z) * focal * width * 0.5,
  };
}

function renderOne(ctx, useAberration) {
  const W = ctx.canvas.width;
  const H = ctx.canvas.height;
  const image = ctx.createImageData(W, H);

  const beta = Number(controls.velocity.value);
  const starRadius = Number(controls.radius.value);
  const sampleCount = Number(controls.samples.value);
  const now = 0;

  const V = { x: beta, y: 0, z: 0 };
  const vHat = beta > 1e-8 ? normalize(V) : { x: 1, y: 0, z: 0 };
  const gamma = 1 / Math.sqrt(Math.max(1e-8, 1 - beta * beta));

  const centerTime = RealTime2a(now, V, starOrigin, { x: 0, y: 0, z: 0 }, observerVelocity, observer);
  const centerEmit = centerTime && centerTime.length ? centerTime[0] : 0;
  const centerPoint = {
    x: starOrigin.x + V.x * centerEmit,
    y: starOrigin.y + V.y * centerEmit,
    z: starOrigin.z + V.z * centerEmit,
  };
  const centerProj = projectPoint(centerPoint, W);

  const distantViewDir = normalize({ x: 0, y: 0, z: -1 });

  for (let iy = 0; iy < sampleCount; iy++) {
    const v = (iy + 0.5) / sampleCount;
    const phi = Math.acos(1 - 2 * v);
    for (let ix = 0; ix < sampleCount * 2; ix++) {
      const u = ix / (sampleCount * 2);
      const theta = u * Math.PI * 2;
      const n = {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      };

      const ofs = { x: n.x * starRadius, y: n.y * starRadius, z: n.z * starRadius };
      const sourceNormal = normalize(ofs);
      const contracted = contractOffset(ofs, V);
      const tSeen = RealTime2a(now, V, contracted, {x:0,y:0,z:0}, observerVelocity, observer);
      if (!tSeen || !tSeen.length) continue;
      const tEmit = tSeen[0];

     // const contracted = contractOffset(ofs, V);
      const p = {
        x: starOrigin.x + contracted.x + V.x * (tEmit+centerEmit),
        y: starOrigin.y + contracted.y + V.y * (tEmit+centerEmit),
        z: starOrigin.z + contracted.z + V.z * (tEmit+centerEmit),
      };
      if (p.z <= 0) continue;

      // Surface normal comes from the original sphere position (before contraction/delay).
      // Keep only the hemisphere visible to the distant observer direction.
      const visibility = sourceNormal.z;//Math.max(0, dot(sourceNormal, distantViewDir));
      if (visibility <= 0) continue;

      // Requested angle term: front-facing along +velocity direction.
      const frontFacing = Math.acos( sourceNormal.x );//Math.max(0, dot(sourceNormal, vHat));

      let intensity = Math.sin( frontFacing );
      if (useAberration) {
        const toObserver = normalize({ x: observer.x - p.x, y: observer.y - p.y, z: observer.z - p.z });
        const cosTheta = aberration( (frontFacing), beta, params.C );
        const beaming = Math.sin( cosTheta);
        intensity = beaming;
      }

      const pr = projectPoint(p, W);
      const sx = W * 0.5 + (pr.x - centerProj.x);
      const sy = H * 0.5 + (pr.y - centerProj.y);
      addToImage(image, sx, sy, intensity * 40);
    }
  }

  tonemap(image);
  ctx.putImageData(image, 0, 0);

  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(W / 2 - 8, H / 2);
  ctx.lineTo(W / 2 + 8, H / 2);
  ctx.moveTo(W / 2, H / 2 - 8);
  ctx.lineTo(W / 2, H / 2 + 8);
  ctx.stroke();
}

function render() {
  controls.velocityLabel.textContent = Number(controls.velocity.value).toFixed(2);
  controls.radiusLabel.textContent = Number(controls.radius.value).toFixed(2);
  controls.samplesLabel.textContent = controls.samples.value;

  ctxPropagation.fillStyle = '#02040a';
  ctxPropagation.fillRect(0, 0, canvasPropagation.width, canvasPropagation.height);
  ctxAberration.fillStyle = '#02040a';
  ctxAberration.fillRect(0, 0, canvasAberration.width, canvasAberration.height);

  renderOne(ctxPropagation, false);
  renderOne(ctxAberration, true);
}

for (const input of [controls.velocity, controls.radius, controls.samples]) {
  input.addEventListener('input', render);
}

render();
