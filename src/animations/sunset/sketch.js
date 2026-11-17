// Sunset
// Copyright (c) 2026 Muhd Lai Razi Muhd Silmi. MIT licence.
// Written with AI assistance (Claude). https://github.com/Laihere/code-animation
//
// The whole animation is controlled by one number, t:
//   t = 0  late afternoon, sun high in the sky
//   t = 1  dusk, sun gone below the sea
// Every frame we work out t from the clock, then paint the picture for that t,
// back to front: sky, sun, sea, reflection. Painting it again ~60 times a
// second with a slightly bigger t is what makes it move.

// ---------------------------------------------------------------------------
// 1. Settings you can play with
// ---------------------------------------------------------------------------

const DURATION = 20; // seconds for the sun to set
const HOLD = 3; // seconds to stay at dusk before starting again
const HORIZON = 0.68; // where the sea starts, as a share of the height (0 = top, 1 = bottom)

// Sky colours at a few key moments. Each colour is [red, green, blue], 0 to 255.
// "top" is the top of the sky, "bottom" is the sky just above the horizon.
// Between two key moments the colours are blended smoothly.
const SKY = [
  { t: 0.0, top: [70, 130, 200], bottom: [190, 220, 240] }, // late afternoon
  { t: 0.45, top: [60, 90, 170], bottom: [250, 190, 120] }, // golden hour
  { t: 0.7, top: [45, 45, 110], bottom: [240, 110, 70] }, // sunset
  { t: 1.0, top: [15, 20, 50], bottom: [90, 50, 80] }, // dusk
];

const SUN_START = [255, 240, 190]; // pale yellow, high in the sky
const SUN_END = [255, 110, 50]; // deep orange, at the horizon

// ---------------------------------------------------------------------------
// 2. Setting up the canvas
// ---------------------------------------------------------------------------

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d"); // ctx is the "pen" we draw with

// A canvas has two sizes: how big it looks on the page (CSS) and how many
// pixels it holds. On sharp screens one CSS pixel is 2 or 3 real pixels, so we
// make the canvas hold that many, then scale the pen so we can keep thinking
// in CSS pixels.
function resize() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * scale;
  canvas.height = canvas.clientHeight * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}
window.addEventListener("resize", resize);
resize();

// ---------------------------------------------------------------------------
// 3. Small helpers
// ---------------------------------------------------------------------------

// Blend two numbers: amount 0 gives a, amount 1 gives b, 0.5 is halfway.
// This is often called "lerp" (linear interpolation).
function mix(a, b, amount) {
  return a + (b - a) * amount;
}

// Blend two colours by blending red, green and blue separately.
function mixColour(c1, c2, amount) {
  return [0, 1, 2].map((i) => Math.round(mix(c1[i], c2[i], amount)));
}

// Turn [r, g, b] into the text the canvas understands, e.g. "rgba(255, 0, 0, 1)".
function rgb(colour, alpha = 1) {
  return `rgba(${colour[0]}, ${colour[1]}, ${colour[2]}, ${alpha})`;
}

// Keep a number between low and high.
function clamp(value, low, high) {
  return Math.min(high, Math.max(low, value));
}

// Find the two key moments either side of t and blend between them.
function skyAt(t) {
  for (let i = 0; i < SKY.length - 1; i++) {
    const a = SKY[i];
    const b = SKY[i + 1];
    if (t <= b.t) {
      const amount = (t - a.t) / (b.t - a.t); // how far we are from a to b, 0 to 1
      return { top: mixColour(a.top, b.top, amount), bottom: mixColour(a.bottom, b.bottom, amount) };
    }
  }
  return SKY[SKY.length - 1];
}

// ---------------------------------------------------------------------------
// 4. Painting one frame
// ---------------------------------------------------------------------------

function draw(t, seconds) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const horizonY = h * HORIZON;
  const sky = skyAt(t);

  // Sky: a vertical gradient from the top colour down to the horizon colour.
  const skyGradient = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGradient.addColorStop(0, rgb(sky.top));
  skyGradient.addColorStop(1, rgb(sky.bottom));
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, w, horizonY);

  // Sun: slides down and a little to the right, ending below the horizon.
  // Easing (t * t) makes it start slowly and speed up, which looks more natural.
  const radius = Math.min(w, h) * 0.06;
  const sunX = mix(w * 0.4, w * 0.55, t);
  const sunY = mix(h * 0.18, horizonY + radius * 1.5, t * t);
  const sunColour = mixColour(SUN_START, SUN_END, t);

  // Glow first (a soft circle that fades to transparent), then the sun on top.
  const glow = ctx.createRadialGradient(sunX, sunY, radius * 0.5, sunX, sunY, radius * 5);
  glow.addColorStop(0, rgb(sunColour, 0.55));
  glow.addColorStop(1, rgb(sunColour, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, horizonY);

  ctx.fillStyle = rgb(sunColour);
  ctx.beginPath();
  ctx.arc(sunX, sunY, radius, 0, Math.PI * 2);
  ctx.fill();

  // Sea: painted after the sun, so it hides the part of the sun below the horizon.
  // Water reflects the sky, so it uses the sky colours, darkened and flipped.
  const black = [0, 0, 0];
  const seaGradient = ctx.createLinearGradient(0, horizonY, 0, h);
  seaGradient.addColorStop(0, rgb(mixColour(sky.bottom, black, 0.35)));
  seaGradient.addColorStop(1, rgb(mixColour(sky.top, black, 0.55)));
  ctx.fillStyle = seaGradient;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Reflection: short, shimmering lines on the water under the sun.
  // "visible" is 1 while the sun is fully above the horizon and drops to 0 as it sinks.
  const visible = clamp((horizonY - sunY + radius) / (2 * radius), 0, 1);
  const rows = 14;
  for (let i = 0; i < rows; i++) {
    const depth = i / rows; // 0 at the horizon, near 1 at the bottom of the reflection
    const y = horizonY + 4 + i * radius * 0.35;
    // Each line wobbles left and right and stretches, using sine waves.
    // Adding i to the time gives every line its own rhythm.
    const wobble = Math.sin(seconds * 1.5 + i * 0.8) * radius * 0.25;
    const halfWidth = radius * (1.1 - depth * 0.6) * (0.75 + 0.25 * Math.sin(seconds * 2.3 + i * 1.7));
    ctx.fillStyle = rgb(sunColour, 0.6 * visible * (1 - depth));
    ctx.fillRect(sunX - halfWidth + wobble, y, halfWidth * 2, 2);
  }
}

// ---------------------------------------------------------------------------
// 5. The animation loop
// ---------------------------------------------------------------------------

// requestAnimationFrame asks the browser to call frame() before it next paints
// the screen, usually 60 times a second. We count our own seconds so that
// pausing (the page sets canvas.dataset.paused) freezes time instead of skipping it.
let seconds = 0;
let last = performance.now();

function frame(now) {
  const step = Math.min((now - last) / 1000, 0.1); // capped, so a hidden tab doesn't jump ahead
  last = now;
  if (canvas.dataset.paused !== "true") seconds += step;

  const loop = seconds % (DURATION + HOLD); // seconds into the current loop
  const t = Math.min(loop / DURATION, 1); // 0 → 1 while setting, then held at 1
  draw(t, seconds);

  requestAnimationFrame(frame);
}

frame(performance.now()); // draw the first frame straight away, then keep going
