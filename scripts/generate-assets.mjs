import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = (...parts) => join(root, 'public', ...parts)

const P = {
  b950: '#210606',
  b900: '#350b0b',
  b800: '#4a1010',
  b700: '#611717',
  b600: '#822a22',
  b500: '#a5483f',
  b400: '#c47067',
  b300: '#db9d96',
  g200: '#f0dea3',
  g300: '#e5c76e',
  g400: '#d9b45c',
  g500: '#c69a3a',
  g600: '#a87c2c',
  g700: '#835f23',
  c50: '#fdfbf6',
  c100: '#fbf8f1',
  c200: '#f6efe0',
  c300: '#ede2cc',
  c400: '#dfcfb1',
  e700: '#4a362c',
  e800: '#2e1f18',
  e900: '#1f1512',
  olive: '#6f7a4b',
  oliveLight: '#8e9a63',
  teal: '#1d3f47',
  tealLight: '#3c6f77',
  flame: '#e08a2e',
  skin: '#e8c8a2',
  veil: '#2e5561',
  veil2: '#3d6b78',
}

const defs = `<defs>
  <linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e2df"/><stop offset="0.55" stop-color="#f8efd2"/><stop offset="1" stop-color="#fdfbf6"/></linearGradient>
  <linearGradient id="gGolden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#822a22"/><stop offset="0.5" stop-color="#c69a3a"/><stop offset="0.85" stop-color="#e5c76e"/><stop offset="1" stop-color="#f0dea3"/></linearGradient>
  <linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#350b0b"/><stop offset="0.45" stop-color="#611717"/><stop offset="0.8" stop-color="#a5483f"/><stop offset="1" stop-color="#d9b45c"/></linearGradient>
  <linearGradient id="gRose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#611717"/><stop offset="0.45" stop-color="#a5483f"/><stop offset="0.75" stop-color="#c47067"/><stop offset="1" stop-color="#f0dea3"/></linearGradient>
  <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1512"/><stop offset="0.6" stop-color="#350b0b"/><stop offset="1" stop-color="#611717"/></linearGradient>
  <linearGradient id="gDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ede2cc"/><stop offset="0.5" stop-color="#f8efd2"/><stop offset="1" stop-color="#fdfbf6"/></linearGradient>
  <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#162f36"/><stop offset="0.5" stop-color="#1d3f47"/><stop offset="0.82" stop-color="#3c6f77"/><stop offset="1" stop-color="#e5c76e"/></linearGradient>
  <linearGradient id="gMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#822a22"/><stop offset="0.35" stop-color="#a5483f"/><stop offset="0.7" stop-color="#d9b45c"/><stop offset="1" stop-color="#f6efe0"/></linearGradient>
  <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#f0dea3" stop-opacity="0.95"/><stop offset="0.55" stop-color="#e5c76e" stop-opacity="0.4"/><stop offset="1" stop-color="#e5c76e" stop-opacity="0"/></radialGradient>
  <linearGradient id="roofGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5c76e"/><stop offset="1" stop-color="#b88a30"/></linearGradient>
  <linearGradient id="wallCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfbf6"/><stop offset="1" stop-color="#ede2cc"/></linearGradient>
  <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f9299"/><stop offset="1" stop-color="#1d3f47"/></linearGradient>
  <linearGradient id="caveDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1f18"/><stop offset="1" stop-color="#4a1010"/></linearGradient>
</defs>`

function tibeb(w, y, inner) {
  let s = `<rect x="0" y="${y}" width="${w}" height="20" fill="${P.b900}"/>`
  s += `<rect x="0" y="${inner === 'bottom' ? y : y + 18}" width="${w}" height="2.5" fill="${P.g600}"/>`
  for (let x = 13; x < w; x += 26) {
    s += `<path d="M${x} ${y + 4} l9 6 l-9 6 l-9 -6z" fill="${P.g400}"/>`
    s += `<path d="M${x} ${y + 7.5} l4.5 2.5 l-4.5 2.5 l-4.5 -2.5z" fill="${P.b700}"/>`
  }
  return s
}

function frame(w, h) {
  return tibeb(w, 0, 'top') + tibeb(w, h - 20, 'bottom')
}

function svgDoc({ w = 800, h = 600, body, extraDefs = '' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${defs}${extraDefs}${body}${frame(w, h)}</svg>\n`
}

function sun(cx, cy, r, { color = P.g300, rays = 12, opacity = 0.5, glow = true } = {}) {
  let s = ''
  if (glow) s += `<circle cx="${cx}" cy="${cy}" r="${r * 3.2}" fill="url(#glow)"/>`
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2
    const l1 = r * 1.28
    const l2 = r * (i % 2 ? 1.65 : 1.95)
    s += `<line x1="${(cx + Math.cos(a) * l1).toFixed(1)}" y1="${(cy + Math.sin(a) * l1).toFixed(1)}" x2="${(cx + Math.cos(a) * l2).toFixed(1)}" y2="${(cy + Math.sin(a) * l2).toFixed(1)}" stroke="${color}" stroke-width="${Math.max(2, r * 0.07).toFixed(1)}" stroke-linecap="round" opacity="${opacity}"/>`
  }
  return s + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`
}

function stars(points, color = P.g300) {
  return points.map(([x, y, r, o = 0.85]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}"/>`).join('')
}

function hill(y, color, { w = 800, h = 600, amp = 1, opacity = 1 } = {}) {
  return `<path d="M0 ${y} C ${w * 0.14} ${y - 30 * amp}, ${w * 0.28} ${y + 18 * amp}, ${w * 0.46} ${y - 6 * amp} S ${w * 0.8} ${y - 34 * amp}, ${w} ${y - 2 * amp} L ${w} ${h} L 0 ${h} Z" fill="${color}" opacity="${opacity}"/>`
}

function cross(cx, cy, s, color = P.g400) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <g fill="${color}">
      <rect x="-3.4" y="-30" width="6.8" height="52" rx="1.4"/>
      <rect x="-16" y="-14.2" width="32" height="6.8" rx="1.4"/>
      <path d="M0 -40 L7 -32 L0 -25 L-7 -32 Z"/>
      <path d="M-25 -10.8 L-17 -18 L-9 -10.8 L-17 -3.6 Z"/>
      <path d="M25 -10.8 L17 -18 L9 -10.8 L17 -3.6 Z"/>
      <path d="M0 30 L7 23 L0 16 L-7 23 Z"/>
    </g>
    <g fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" opacity="0.9">
      <path d="M0 -21 L4.8 -16.6 L0 -12.2 L-4.8 -16.6 Z"/>
      <path d="M0 3 L4.8 7.4 L0 11.8 L-4.8 7.4 Z"/>
      <path d="M-9.5 -10.8 H-5.5 M9.5 -10.8 H5.5"/>
      <path d="M0 -29 V-34 M0 28 V32"/>
    </g>
  </g>`
}

function church(cx, baseY, s, opts = {}) {
  const wall = opts.wall || 'url(#wallCream)'
  const wallShade = opts.wallShade || P.c300
  const roof = opts.roof || 'url(#roofGold)'
  const trim = opts.trim || P.g500
  const door = opts.door || P.b800
  const crossColor = opts.crossColor || P.g400
  const lineColor = opts.lineColor || P.c400
  let g = ''
  g += `<ellipse cx="0" cy="4" rx="102" ry="11" fill="${P.e900}" opacity="0.16"/>`
  g += `<rect x="-88" y="-8" width="176" height="9" rx="3" fill="${wallShade}"/>`
  g += `<rect x="-76" y="-14" width="152" height="6" rx="2.5" fill="${wall}"/>`
  g += `<path d="M-60 -14 V-84 Q-60 -96 -48 -96 H48 Q60 -96 60 -84 V-14 Z" fill="${wall}"/>`
  g += `<path d="M12 -96 H48 Q60 -96 60 -84 V-14 H12 Z" fill="${wallShade}" opacity="0.42"/>`
  g += `<line x1="-60" y1="-82" x2="60" y2="-82" stroke="${lineColor}" stroke-width="1.4" opacity="0.6"/>`
  g += `<rect x="-60" y="-90" width="120" height="6" fill="${trim}"/>`
  g += `<rect x="-60" y="-19" width="120" height="4" fill="${trim}" opacity="0.5"/>`
  for (const x of [-40, 40]) {
    g += `<path d="M${x - 7} -34 V-58 A7 7 0 0 1 ${x + 7} -58 V-34 Z" fill="${P.b700}" opacity="0.92"/>`
    g += `<path d="M${x - 7} -34 V-58 A7 7 0 0 1 ${x + 7} -58 V-34 Z" fill="none" stroke="${trim}" stroke-width="2"/>`
    g += `<line x1="${x}" y1="-64" x2="${x}" y2="-42" stroke="${trim}" stroke-width="1.3" opacity="0.75"/>`
    g += `<line x1="${x - 5}" y1="-52" x2="${x + 5}" y2="-52" stroke="${trim}" stroke-width="1.3" opacity="0.75"/>`
  }
  g += `<path d="M-15 0 V-40 A15 15 0 0 1 15 -40 V0 Z" fill="${door}"/>`
  g += `<path d="M-15 0 V-40 A15 15 0 0 1 15 -40 V0 Z" fill="none" stroke="${trim}" stroke-width="2.4"/>`
  g += `<line x1="0" y1="-54" x2="0" y2="0" stroke="${trim}" stroke-width="1.8" opacity="0.7"/>`
  g += `<line x1="-15" y1="-40" x2="15" y2="-40" stroke="${trim}" stroke-width="2" opacity="0.8"/>`
  g += `<path d="M-9 0 V-30 A4 4 0 0 1 -1 -30 V0 Z" fill="none" stroke="${trim}" stroke-width="1.2" opacity="0.55"/>`
  g += `<path d="M1 0 V-30 A4 4 0 0 1 9 -30 V0 Z" fill="none" stroke="${trim}" stroke-width="1.2" opacity="0.55"/>`
  g += cross(-5.5, -24, 0.28, trim)
  g += cross(5.5, -24, 0.28, trim)
  for (const x of [-32, -16, 0, 16, 32]) {
    g += `<path d="M${x} -87 l2.4 2.4 l-2.4 2.4 l-2.4 -2.4z" fill="${P.b900}" opacity="0.65"/>`
  }
  g += `<rect x="-74" y="-98" width="148" height="7" rx="3" fill="${trim}"/>`
  g += `<path d="M-68 -98 L-5 -172 Q0 -181 5 -172 L68 -98 Z" fill="${roof}"/>`
  g += `<path d="M5 -172 L68 -98 H18 Z" fill="${P.b900}" opacity="0.12"/>`
  g += `<path d="M0 -174 Q-12 -136 -48 -100 M0 -174 Q-6 -136 -24 -100 M0 -174 V-100 M0 -174 Q6 -136 24 -100 M0 -174 Q12 -136 48 -100" fill="none" stroke="${P.g600}" stroke-width="2.2" opacity="0.5"/>`
  g += `<path d="M-62 -114 H62" stroke="${trim}" stroke-width="4" opacity="0.65"/>`
  g += `<line x1="0" y1="-176" x2="0" y2="-188" stroke="${P.g500}" stroke-width="4"/>`
  g += cross(0, -200, 0.72, crossColor)
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">${g}</g>`
}

function tree(x, y, s, opts = {}) {
  const trunk = opts.trunk || P.e700
  const leaf = opts.leaf || P.olive
  const leaf2 = opts.leaf2 || P.oliveLight
  const fruit = opts.fruit || P.g400
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="2" rx="26" ry="6" fill="${P.e900}" opacity="0.14"/>
    <rect x="-3.5" y="-34" width="7" height="36" rx="3" fill="${trunk}"/>
    <path d="M0 -30 L-12 -44 M0 -26 L13 -42" stroke="${trunk}" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="0" cy="-48" rx="34" ry="24" fill="${leaf}"/>
    <ellipse cx="-22" cy="-40" rx="22" ry="17" fill="${leaf2}" opacity="0.9"/>
    <ellipse cx="22" cy="-42" rx="22" ry="17" fill="${leaf}"/>
    <ellipse cx="0" cy="-62" rx="22" ry="16" fill="${leaf2}"/>
    <circle cx="-14" cy="-50" r="3" fill="${fruit}"/>
    <circle cx="12" cy="-54" r="3" fill="${fruit}"/>
    <circle cx="18" cy="-38" r="2.6" fill="${fruit}"/>
    <circle cx="-4" cy="-64" r="2.6" fill="${fruit}"/>
  </g>`
}

function bush(x, y, s, color = P.olive) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="30" ry="18" fill="${color}"/>
    <ellipse cx="-18" cy="4" rx="18" ry="12" fill="${P.oliveLight}" opacity="0.85"/>
    <ellipse cx="18" cy="3" rx="16" ry="11" fill="${color}"/>
  </g>`
}

function bird(x, y, s, color = P.c50) {
  return `<path d="M${x - 11 * s} ${y} q${6 * s} ${-7 * s} ${11 * s} 0 q${5 * s} ${-7 * s} ${11 * s} 0" fill="none" stroke="${color}" stroke-width="${2 * s}" stroke-linecap="round" opacity="0.8"/>`
}

function archPath(cx, baseY, w, h) {
  const r = w / 2
  return `M${cx - r} ${baseY} V${baseY - h + r} A${r} ${r} 0 0 1 ${cx + r} ${baseY - h + r} V${baseY} Z`
}

function arch(cx, baseY, w, h) {
  return `<g>
    <path d="${archPath(cx, baseY, w, h)}" fill="${P.g500}"/>
    <path d="${archPath(cx, baseY, w - 14, h - 8)}" fill="${P.b800}"/>
    <path d="${archPath(cx, baseY, w - 26, h - 16)}" fill="${P.b700}"/>
    <path d="${archPath(cx, baseY, w - 26, h - 16)}" fill="none" stroke="${P.g400}" stroke-width="2" opacity="0.55"/>
  </g>`
}

function candle(x, y, s, opts = {}) {
  const body = opts.body || P.c100
  const flame = opts.flame || P.g300
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="-58" r="44" fill="url(#glow)" opacity="0.85"/>
    <path d="M-16 0 L-21 -13 H21 L16 0 Z" fill="${P.g500}"/>
    <rect x="-10" y="-74" width="20" height="64" rx="3" fill="${body}"/>
    <path d="M-10 -62 q5 9 0 18" stroke="${P.c300}" stroke-width="3" fill="none" opacity="0.85"/>
    <rect x="-10" y="-74" width="20" height="6" rx="2" fill="${P.c300}"/>
    <line x1="0" y1="-74" x2="0" y2="-82" stroke="${P.e800}" stroke-width="2.5"/>
    <path d="M0 -104 C 11 -89 10 -82 0 -78 C -10 -82 -11 -89 0 -104 Z" fill="${flame}"/>
    <path d="M0 -95 C 4 -88 4 -83 0 -80 C -4 -83 -4 -88 0 -95 Z" fill="${P.c50}"/>
  </g>`
}

function mBook(cx, cy, s) {
  let lines = ''
  for (let i = 0; i < 4; i++) {
    const y = -14 + i * 9
    lines += `<line x1="-52" y1="${y}" x2="-10" y2="${y}" stroke="${P.g600}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`
    lines += `<line x1="10" y1="${y}" x2="52" y2="${y}" stroke="${P.g600}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="-10" r="96" fill="url(#glow)" opacity="0.8"/>
    <path d="M-70 30 Q-36 16 0 30 V-28 Q-36 -42 -70 -28 Z" fill="${P.c50}" stroke="${P.b700}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M70 30 Q36 16 0 30 V-28 Q36 -42 70 -28 Z" fill="${P.c100}" stroke="${P.b700}" stroke-width="3.5" stroke-linejoin="round"/>
    <line x1="0" y1="-28" x2="0" y2="30" stroke="${P.b700}" stroke-width="4"/>
    ${lines}
    <rect x="-24" y="34" width="48" height="7" rx="3" fill="${P.g500}"/>
    <path d="M0 44 l7 10 l-7 10 l-7 -10z" fill="${P.g400}"/>
  </g>${cross(cx, cy - 76 * s, 0.62 * s, P.g400)}`
}

function mChalice(cx, cy, s) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="-14" r="92" fill="url(#glow)" opacity="0.85"/>
    <path d="M-46 -42 Q-46 8 0 18 Q46 8 46 -42 Z" fill="url(#roofGold)" stroke="${P.g600}" stroke-width="2.5"/>
    <ellipse cx="0" cy="-42" rx="46" ry="10" fill="${P.b700}" stroke="${P.g500}" stroke-width="3"/>
    <ellipse cx="0" cy="-42" rx="35" ry="6" fill="${P.b900}" opacity="0.7"/>
    <rect x="-5" y="16" width="10" height="36" fill="${P.g500}"/>
    <ellipse cx="0" cy="27" rx="13" ry="6" fill="${P.g400}"/>
    <path d="M-32 60 Q0 46 32 60 L36 68 H-36 Z" fill="url(#roofGold)" stroke="${P.g600}" stroke-width="2"/>
    ${cross(0, -8, 0.34, P.g300)}
  </g>${cross(cx, cy - 88 * s, 0.7 * s, P.g400)}`
}

function mMary(cx, cy, s, opts = {}) {
  const veil = opts.veil || P.veil
  const veil2 = opts.veil2 || P.veil2
  let dots = ''
  for (const [x, y, r] of [[-30, 20, 2.4], [30, 26, 2.4], [-24, 46, 2], [26, 50, 2], [-36, -6, 2], [36, 0, 2]]) {
    dots += `<circle cx="${x}" cy="${y}" r="${r}" fill="${P.g300}" opacity="0.85"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="-12" r="98" fill="url(#glow)" opacity="0.85"/>
    <circle cx="0" cy="-14" r="68" fill="none" stroke="${P.g400}" stroke-width="2.6" stroke-dasharray="1 9" stroke-linecap="round"/>
    <path d="M-58 82 Q-62 8 -38 -38 Q-20 -68 0 -72 Q20 -68 38 -38 Q62 8 58 82 Z" fill="${veil}"/>
    <path d="M-44 78 Q-46 14 -26 -28 Q-13 -48 0 -52 Q13 -48 26 -28 Q46 14 44 78 Z" fill="${veil2}"/>
    <path d="M-22 -32 Q0 -62 22 -32" fill="none" stroke="${P.g400}" stroke-width="3.4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-18" rx="15" ry="19" fill="${P.skin}"/>
    <path d="M-16 -28 Q0 -45 16 -28 Q8 -37 0 -37 Q-8 -37 -16 -28 Z" fill="${veil}"/>
    <path d="M-8 -20 q3 -2.6 6 0 M2 -20 q3 -2.6 6 0" fill="none" stroke="${P.e700}" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
    <path d="M-3 -9 q3 2 6 0" fill="none" stroke="${P.b500}" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
    ${dots}
    ${cross(-34, 18, 0.32, P.g300)}
    ${cross(34, 18, 0.32, P.g300)}
    <circle cx="2" cy="24" r="22" fill="url(#glow)" opacity="0.9"/>
    <circle cx="2" cy="24" r="13.5" fill="none" stroke="${P.g400}" stroke-width="2.2"/>
    <path d="M-4 18 L8 30 M8 18 L-4 30" stroke="${P.g400}" stroke-width="1.6" opacity="0.75"/>
    <path d="M-17 70 Q-14 40 2 36 Q18 40 21 70 Z" fill="${P.c50}" stroke="${P.g400}" stroke-width="2.2"/>
    <path d="M-10 57 H14 M2 45 V66" stroke="${P.g400}" stroke-width="1.8" opacity="0.75"/>
    <circle cx="2" cy="27" r="8" fill="${P.skin}"/>
    <path d="M-5 24 q7 -6 14 0" fill="none" stroke="${P.g500}" stroke-width="1.6" stroke-linecap="round"/>
  </g>`
}

function mDove(cx, cy, s, color = P.c50) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="88" fill="url(#glow)" opacity="0.75"/>
    <path d="M12 -6 Q-10 -66 -58 -56 Q-34 -38 -36 -12 Q-20 -20 -6 -8 Z" fill="${color}"/>
    <path d="M10 6 Q-18 42 -54 40 Q-32 26 -30 8 Q-18 16 -6 4 Z" fill="${color}" opacity="0.85"/>
    <ellipse cx="0" cy="8" rx="40" ry="20" fill="${color}" transform="rotate(-12)"/>
    <circle cx="34" cy="-6" r="13" fill="${color}"/>
    <path d="M46 -6 L60 -2 L46 2 Z" fill="${P.g400}"/>
    <circle cx="38" cy="-9" r="2" fill="${P.e800}"/>
    <path d="M-36 12 L-60 26 L-52 4 Z" fill="${color}" opacity="0.9"/>
  </g>`
}

function waves(baseY, opts = {}) {
  const w = opts.w || 800
  const h = opts.h || 600
  let s = ''
  const layers = [
    { y: baseY, c: '#3c6f77', op: 1 },
    { y: baseY + 26, c: '#2a5760', op: 1 },
    { y: baseY + 56, c: '#1d3f47', op: 1 },
  ]
  for (const layer of layers) {
    let d = `M0 ${layer.y}`
    const seg = 50
    for (let x = 0; x < w; x += seg * 2) {
      d += ` q${seg} -16 ${seg * 2} 0`
    }
    d += ` L ${w} ${h} L 0 ${h} Z`
    s += `<path d="${d}" fill="${layer.c}" opacity="${layer.op}"/>`
    for (let x = 20; x < w; x += 100) {
      s += `<path d="M${x} ${layer.y + 12} q14 -7 28 0" fill="none" stroke="${P.c50}" stroke-width="2.4" stroke-linecap="round" opacity="0.22"/>`
    }
  }
  return s
}

function mFlame(cx, baseY, s) {
  let sparks = ''
  for (const [x, y, r] of [[-40, -120, 3.5], [34, -140, 4], [52, -96, 3], [-58, -88, 2.6], [12, -168, 3], [-18, -152, 2.4]]) {
    sparks += `<circle cx="${x}" cy="${y}" r="${r}" fill="${P.g300}" opacity="0.85"/>`
  }
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">
    <circle cx="0" cy="-64" r="124" fill="url(#glow)" opacity="0.85"/>
    <rect x="-78" y="-16" width="156" height="20" rx="10" fill="${P.e800}" transform="rotate(-11)"/>
    <rect x="-78" y="-16" width="156" height="20" rx="10" fill="${P.e700}" transform="rotate(11)"/>
    <path d="M0 -12 C -48 -44 -42 -98 -8 -138 C -12 -102 2 -94 8 -116 C 24 -88 48 -48 0 -12 Z" fill="${P.flame}"/>
    <path d="M0 -18 C -30 -44 -26 -80 -4 -106 C -4 -80 6 -76 10 -92 C 22 -68 32 -44 0 -18 Z" fill="${P.g400}"/>
    <path d="M0 -24 C -15 -42 -13 -64 0 -80 C 2 -62 8 -58 10 -66 C 17 -50 17 -34 0 -24 Z" fill="${P.g200}"/>
    ${sparks}
  </g>${cross(cx, baseY - 176 * s, 0.82 * s, P.g400)}`
}

function mStar(cx, cy, s) {
  let rays = ''
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const l1 = 46
    const l2 = i % 2 ? 118 : 96
    rays += `<line x1="${(Math.cos(a) * l1).toFixed(1)}" y1="${(Math.sin(a) * l1).toFixed(1)}" x2="${(Math.cos(a) * l2).toFixed(1)}" y2="${(Math.sin(a) * l2).toFixed(1)}" stroke="${P.g300}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="120" fill="url(#glow)"/>
    ${rays}
    <path d="M0 -56 L12 -14 L56 0 L12 14 L0 56 L-12 14 L-56 0 L-12 -14 Z" fill="${P.g400}"/>
    <path d="M0 -38 L9 -10 L38 0 L9 10 L0 38 L-9 10 L-38 0 L-9 -10 Z" fill="${P.c50}"/>
  </g>`
}

function mTomb(cx, baseY, s) {
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">
    <circle cx="0" cy="-120" r="190" fill="url(#glow)"/>
    <path d="M-170 0 Q-140 -100 -40 -126 Q40 -152 130 -100 Q180 -66 190 0 Z" fill="#5b4a3c"/>
    <path d="M-150 0 Q-122 -84 -34 -106 Q38 -128 112 -84 Q156 -56 162 0 Z" fill="#786251"/>
    <path d="M-52 0 V-96 A52 52 0 0 1 52 -96 V0 Z" fill="${P.e900}"/>
    <path d="M-38 0 V-92 A38 38 0 0 1 38 -92 V0 Z" fill="url(#glow)"/>
    <path d="M-24 0 V-88 A24 24 0 0 1 24 -88 V0 Z" fill="${P.g200}" opacity="0.9"/>
    <path d="M-46 0 L-30 -48 L-6 -46 L-14 0 Z" fill="${P.c50}" opacity="0.9"/>
    <g transform="translate(104 0) rotate(-14)">
      <ellipse cx="0" cy="-4" rx="52" ry="62" fill="#8a715c"/>
      <ellipse cx="-8" cy="-10" rx="48" ry="58" fill="#9c836c"/>
      <ellipse cx="-8" cy="-10" rx="30" ry="38" fill="none" stroke="${P.e800}" stroke-width="2.4" opacity="0.35"/>
    </g>
    <path d="M-84 6 Q0 -8 96 10 L96 24 Q0 8 -84 22 Z" fill="${P.olive}" opacity="0.85"/>
  </g>${cross(cx - 148 * s, baseY - 74 * s, 1.2 * s, P.b700)}`
}

function mScroll(cx, cy, s, opts = {}) {
  let lines = ''
  for (let i = 0; i < 5; i++) {
    const y = -26 + i * 14
    const w = i === 4 ? 40 : 72
    lines += `<line x1="-40" y1="${y}" x2="${-40 + w}" y2="${y}" stroke="${P.g600}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="100" fill="url(#glow)" opacity="0.7"/>
    <rect x="-76" y="-48" width="152" height="96" rx="4" fill="${P.c100}" stroke="${P.c400}" stroke-width="2.5"/>
    <rect x="-86" y="-58" width="16" height="116" rx="8" fill="${P.g500}" stroke="${P.g600}" stroke-width="2"/>
    <rect x="70" y="-58" width="16" height="116" rx="8" fill="${P.g500}" stroke="${P.g600}" stroke-width="2"/>
    ${lines}
    <circle cx="42" cy="26" r="13" fill="${P.b700}" stroke="${P.g400}" stroke-width="2.5"/>
    <path d="M42 19 v14 M36 26 h12" stroke="${P.g300}" stroke-width="2.4" stroke-linecap="round"/>
  </g>`
}

function mLyre(cx, cy, s) {
  let strings = ''
  for (let i = 0; i < 5; i++) {
    const x = -16 + i * 8
    strings += `<line x1="${x}" y1="-52" x2="${x}" y2="26" stroke="${P.g200}" stroke-width="2" opacity="0.9"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="-6" r="102" fill="url(#glow)" opacity="0.75"/>
    <path d="M-38 34 Q-46 -18 -30 -58 Q-24 -70 -12 -62 Q-22 -24 -14 22 Q-4 34 0 34 Q4 34 14 22 Q22 -24 12 -62 Q24 -70 30 -58 Q46 -18 38 34 Z" fill="url(#roofGold)" stroke="${P.g600}" stroke-width="2.6"/>
    <rect x="-42" y="-66" width="84" height="10" rx="5" fill="${P.g500}" stroke="${P.g600}" stroke-width="2"/>
    <rect x="-30" y="28" width="60" height="18" rx="6" fill="${P.b700}" stroke="${P.g400}" stroke-width="2.4"/>
    ${strings}
    <path d="M-22 -44 H22" stroke="${P.g400}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="58" cy="-34" r="9" fill="${P.g300}"/><rect x="65" y="-58" width="3.6" height="26" fill="${P.g300}"/>
    <path d="M65 -58 q10 2 12 12" fill="none" stroke="${P.g300}" stroke-width="3.6" stroke-linecap="round"/>
    <circle cx="-62" cy="-54" r="7" fill="${P.g400}"/><rect x="-57" y="-74" width="3.2" height="22" fill="${P.g400}"/>
    <path d="M-57 -74 q9 2 10 10" fill="none" stroke="${P.g400}" stroke-width="3.2" stroke-linecap="round"/>
  </g>`
}

function mShield(cx, cy, s) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="0" r="118" fill="url(#glow)" opacity="0.85"/>
    <g opacity="0.9">
      <rect x="-4" y="-128" width="8" height="256" rx="4" fill="${P.g500}" transform="rotate(32)"/>
      <path d="M0 -148 L10 -126 L-10 -126 Z" fill="${P.c100}" transform="rotate(32)"/>
      <rect x="-4" y="-128" width="8" height="256" rx="4" fill="${P.g400}" transform="rotate(-32)"/>
      <path d="M0 -148 L10 -126 L-10 -126 Z" fill="${P.c100}" transform="rotate(-32)"/>
    </g>
    <path d="M0 -74 L66 -52 Q70 20 0 82 Q-70 20 -66 -52 Z" fill="${P.b700}" stroke="${P.g400}" stroke-width="5"/>
    <path d="M0 -60 L54 -42 Q57 16 0 68 Q-57 16 -54 -42 Z" fill="${P.b600}" opacity="0.75"/>
    <path d="M0 -40 V42 M-26 -18 H26" stroke="${P.g300}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="0" cy="-46" r="5.5" fill="${P.g300}"/>
    <circle cx="-28" cy="-18" r="5" fill="${P.g300}"/>
    <circle cx="28" cy="-18" r="5" fill="${P.g300}"/>
    <circle cx="0" cy="46" r="5" fill="${P.g300}"/>
  </g>`
}

function mBowl(cx, cy, s) {
  let steam = ''
  for (const [x, o] of [[-18, 0.7], [0, 0.85], [18, 0.65]]) {
    steam += `<path d="M${x} -58 q-10 -14 0 -26 q10 -12 0 -24" fill="none" stroke="${P.c50}" stroke-width="4" stroke-linecap="round" opacity="${o}"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="-6" r="104" fill="url(#glow)" opacity="0.7"/>
    <path d="M-72 0 Q-66 54 0 58 Q66 54 72 0 Z" fill="${P.b700}" stroke="${P.g400}" stroke-width="4"/>
    <ellipse cx="0" cy="0" rx="72" ry="14" fill="${P.g500}"/>
    <ellipse cx="0" cy="0" rx="60" ry="9" fill="${P.flame}" opacity="0.9"/>
    <ellipse cx="-16" cy="-1" rx="14" ry="4" fill="${P.g300}" opacity="0.8"/>
    <ellipse cx="20" cy="2" rx="10" ry="3" fill="${P.oliveLight}" opacity="0.85"/>
    ${steam}
    <g transform="translate(0 74)">
      <ellipse cx="0" cy="0" rx="64" ry="14" fill="${P.c300}" stroke="${P.g500}" stroke-width="3"/>
      <ellipse cx="0" cy="-3" rx="56" ry="11" fill="${P.c200}"/>
      <circle cx="-22" cy="-3" r="2.4" fill="${P.g600}" opacity="0.6"/>
      <circle cx="8" cy="-6" r="2.4" fill="${P.g600}" opacity="0.6"/>
      <circle cx="26" cy="0" r="2.4" fill="${P.g600}" opacity="0.6"/>
      <circle cx="-4" cy="1" r="2.4" fill="${P.g600}" opacity="0.6"/>
    </g>
  </g>`
}

function mGate(cx, baseY, s) {
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">
    <rect x="-150" y="-190" width="54" height="190" rx="4" fill="${P.c300}" stroke="${P.g500}" stroke-width="3"/>
    <rect x="96" y="-190" width="54" height="190" rx="4" fill="${P.c300}" stroke="${P.g500}" stroke-width="3"/>
    <path d="M-150 -190 Q-150 -276 0 -286 Q150 -276 150 -190 H96 Q96 -236 0 -242 Q-96 -236 -96 -190 Z" fill="${P.g500}" stroke="${P.g600}" stroke-width="3"/>
    <path d="M-126 -190 Q-126 -250 0 -262 Q126 -250 126 -190" fill="none" stroke="${P.c200}" stroke-width="2.4" opacity="0.7"/>
    ${cross(-123, -236, 0.62, P.b700)}
    ${cross(123, -236, 0.62, P.b700)}
    <rect x="-164" y="-16" width="82" height="16" rx="2" fill="${P.c400}"/>
    <rect x="82" y="-16" width="82" height="16" rx="2" fill="${P.c400}"/>
    <path d="M-162 -12 h78 M-162 -5 h78 M84 -12 h78 M84 -5 h78" stroke="${P.e800}" stroke-width="1.4" opacity="0.22"/>
  </g>`
}

function mUmbrella(cx, baseY, s) {
  let fringes = ''
  for (let i = -4; i <= 4; i++) {
    const x = i * 17
    fringes += `<line x1="${x}" y1="0" x2="${x}" y2="16" stroke="${P.g300}" stroke-width="3" stroke-linecap="round"/>`
    fringes += `<circle cx="${x}" cy="19" r="3" fill="${P.g400}"/>`
  }
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">
    <line x1="0" y1="-164" x2="0" y2="0" stroke="${P.g500}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-92 -2 Q-88 -74 0 -84 Q88 -74 92 -2 Z" fill="${P.b700}" stroke="${P.g400}" stroke-width="3.5"/>
    <path d="M-46 -2 Q-44 -62 0 -82 Q44 -62 46 -2 Z" fill="${P.b600}"/>
    <path d="M-92 -2 H92" stroke="${P.g400}" stroke-width="4"/>
    ${fringes}
    ${cross(0, -176, 0.62, P.g300)}
  </g>`
}

function mCenser(cx, cy, s) {
  let smoke = ''
  for (const [x, d] of [[0, 'M0 -46 q-16 -14 0 -30 q16 -16 0 -34'], [-12, 'M-12 -40 q-12 -12 0 -24'], [12, 'M12 -44 q12 -14 0 -28']]) {
    smoke += `<path d="${d}" fill="none" stroke="${P.c100}" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`
  }
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
    <circle cx="0" cy="8" r="108" fill="url(#glow)" opacity="0.75"/>
    <line x1="0" y1="-126" x2="0" y2="-78" stroke="${P.g500}" stroke-width="4"/>
    ${cross(0, -132, 0.42, P.g300)}
    <path d="M-40 -44 Q0 -72 40 -44 Q38 -22 0 -18 Q-38 -22 -40 -44 Z" fill="url(#roofGold)" stroke="${P.g600}" stroke-width="2.6"/>
    <path d="M-52 10 Q-48 -22 0 -26 Q48 -22 52 10 Q52 46 0 58 Q-52 46 -52 10 Z" fill="url(#roofGold)" stroke="${P.g600}" stroke-width="2.6"/>
    <path d="M-52 10 H52" stroke="${P.g700}" stroke-width="3" opacity="0.7"/>
    <circle cx="0" cy="16" r="9" fill="${P.b700}"/>
    ${cross(0, 16, 0.26, P.g300)}
    ${smoke}
  </g>`
}

function mCave(cx, baseY, s) {
  return `<g transform="translate(${cx} ${baseY}) scale(${s})">
    <path d="M-180 0 Q-168 -150 -40 -186 Q58 -214 140 -136 Q188 -84 192 0 Z" fill="#4a362c"/>
    <path d="M-150 0 Q-140 -128 -32 -160 Q48 -184 116 -116 Q154 -72 158 0 Z" fill="url(#caveDark)"/>
    <path d="M-150 0 Q-140 -128 -32 -160 Q-60 -96 -52 0 Z" fill="#6b5347" opacity="0.45"/>
    <path d="M-92 -6 Q-90 -58 -40 -64 Q-10 -66 4 -42 L4 -6 Z" fill="${P.e900}" opacity="0.6"/>
    <circle cx="10" cy="-30" r="120" fill="url(#glow)" opacity="0.5"/>
    <g transform="translate(-30 0)">
      <path d="M-34 0 L-54 34 H54 L34 0 Z" fill="${P.e700}" stroke="${P.g500}" stroke-width="3"/>
      <path d="M-44 18 H44 M-38 30 H38" stroke="${P.g500}" stroke-width="3" opacity="0.8"/>
      <ellipse cx="0" cy="-6" rx="26" ry="16" fill="${P.c50}"/>
      <circle cx="0" cy="-18" r="15" fill="url(#glow)"/>
      <circle cx="0" cy="-6" r="8" fill="${P.skin}"/>
    </g>
    <g transform="translate(88 0)">
      <path d="M-26 0 Q-34 -56 -8 -72 Q16 -80 26 -46 Q32 -22 30 0 Z" fill="${P.veil}"/>
      <circle cx="0" cy="-72" r="19" fill="${P.skin}"/>
      <path d="M-20 -74 Q-2 -102 20 -76 Q8 -88 0 -86 Q-10 -88 -20 -74 Z" fill="${P.veil}"/>
      <path d="M-12 -68 q14 -6 26 0" fill="none" stroke="${P.veil}" stroke-width="3" opacity="0.7"/>
      <circle cx="0" cy="-72" r="26" fill="none" stroke="${P.g400}" stroke-width="2.4" opacity="0.8"/>
    </g>
    <g transform="translate(36 0)">
      <path d="M-20 0 Q-26 -40 -4 -52 Q14 -58 22 -32 Q26 -14 24 0 Z" fill="${P.e700}"/>
      <circle cx="2" cy="-54" r="15" fill="${P.skin}"/>
      <path d="M-12 -58 Q2 -74 16 -56 Q6 -64 2 -62 Q-6 -64 -12 -58 Z" fill="${P.e800}"/>
      <path d="M2 -28 V-4" stroke="${P.g500}" stroke-width="4" stroke-linecap="round"/>
      <path d="M-8 -40 H12" stroke="${P.g500}" stroke-width="3.4" stroke-linecap="round"/>
    </g>
  </g>`
}

function flowers(cx, baseY, s, seed = 1) {
  let out = ''
  const stems = [
    [-120, -66, 0.9],
    [-86, -92, 1.05],
    [96, -80, 0.95],
    [130, -60, 0.85],
  ]
  for (const [dx, h, k] of stems) {
    const x = cx + dx * s * seed
    const top = baseY + h * s * seed
    out += `<path d="M${x} ${baseY + 6} Q${x - 8} ${(baseY + top) / 2} ${x} ${top}" fill="none" stroke="${P.olive}" stroke-width="${4 * s}" stroke-linecap="round"/>`
    out += `<ellipse cx="${x - 12 * k}" cy="${(baseY + top) / 2 + 8}" rx="${14 * k}" ry="${7 * k}" fill="${P.oliveLight}" transform="rotate(-28 ${x - 12 * k} ${(baseY + top) / 2 + 8})"/>`
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2
      out += `<circle cx="${(x + Math.cos(a) * 11 * k).toFixed(1)}" cy="${(top + Math.sin(a) * 11 * k).toFixed(1)}" r="${7 * k}" fill="${P.c50}" opacity="0.95"/>`
    }
    out += `<circle cx="${x}" cy="${top}" r="${6 * k}" fill="${P.g400}"/>`
  }
  return out
}

function flock(xs, y, color) {
  return xs.map((x, i) => bird(x, y + (i % 3) * 16, 0.8 + (i % 2) * 0.3, color)).join('')
}

/* ------------------------------------------------------------------ */
/* Individual illustrations                                            */
/* ------------------------------------------------------------------ */

const images = {}

images['images/hero-monastery.svg'] = svgDoc({
  w: 1600,
  h: 1000,
  body: `
    <rect x="0" y="0" width="1600" height="1000" fill="url(#gDusk)"/>
    ${stars([[180, 150, 2.2, 0.6], [420, 90, 1.8, 0.5], [760, 180, 2, 0.45], [1180, 120, 2, 0.5], [1420, 220, 1.6, 0.5], [980, 70, 1.6, 0.4]], P.g300)}
    ${sun(1130, 560, 130, { color: P.g300, rays: 20, opacity: 0.35 })}
    <path d="M0 640 C 260 560 480 640 700 610 S 1180 540 1600 620 L1600 1000 L0 1000 Z" fill="#4a1010" opacity="0.85"/>
    <path d="M0 730 C 300 690 520 760 820 720 S 1320 660 1600 730 L1600 1000 L0 1000 Z" fill="#350b0b"/>
    ${church(1120, 720, 1.9, { wall: 'url(#wallCream)', wallShade: '#c9b18a', roof: 'url(#roofGold)', door: P.b900 })}
    ${tree(640, 770, 1.55, { leaf: '#5c6140', leaf2: '#767c52' })}
    ${tree(1510, 790, 1.35, { leaf: '#5c6140', leaf2: '#767c52' })}
    ${bush(300, 790, 1.5, '#4d5238')}
    <path d="M0 860 C 320 820 620 900 900 860 S 1360 820 1600 870 L1600 1000 L0 1000 Z" fill="#210606"/>
    <path d="M1010 860 Q1060 900 1040 940 Q1000 970 1080 1000" fill="none" stroke="${P.g500}" stroke-width="5" opacity="0.2"/>
    ${flock([300, 380, 520, 1320, 1400], 300, P.g200)}
  `,
})

images['images/home-welcome.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gMist)"/>
    ${sun(600, 200, 62, { color: P.g200, rays: 14, opacity: 0.4 })}
    ${hill(430, '#b8956a', { amp: 0.9 })}
    ${hill(486, '#967254', { amp: 1 })}
    ${church(330, 476, 1.28)}
    ${tree(120, 500, 1.15)}
    ${tree(630, 512, 1.3)}
    ${bush(720, 540, 1.2)}
    <path d="M330 486 Q280 530 360 560 Q440 590 380 600 L800 600 L800 540 Q600 520 470 492 Z" fill="#c9a978" opacity="0.8"/>
    <path d="M340 490 Q300 530 365 556 Q428 582 392 600" fill="none" stroke="${P.c50}" stroke-width="5" opacity="0.5" stroke-dasharray="14 16" stroke-linecap="round"/>
    ${flock([170, 230, 520], 170, P.g300)}
  `,
})

images['images/about-monastery.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${sun(400, 300, 120, { color: P.g200, rays: 24, opacity: 0.3 })}
    ${arch(400, 560, 500, 500)}
    <path d="M170 560 V300 A230 230 0 0 1 630 300 V560 Z" fill="#611717"/>
    ${hill(452, '#8a6b4f', { amp: 0.7 })}
    ${hill(500, '#6b4a36', { amp: 0.8 })}
    ${church(400, 486, 1.32)}
    ${tree(228, 530, 0.95, { leaf: '#4d5238', leaf2: '#60674a' })}
    ${tree(580, 534, 0.95, { leaf: '#4d5238', leaf2: '#60674a' })}
    <path d="M228 540 H580" stroke="${P.g500}" stroke-width="3" opacity="0.6"/>
  `,
})

images['images/visit-gate.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDawn)"/>
    ${sun(560, 170, 54, { color: P.g300, rays: 14, opacity: 0.4 })}
    ${hill(430, '#cdb18c', { amp: 0.8 })}
    ${hill(486, '#b39271', { amp: 0.8 })}
    ${church(430, 420, 0.82, { wall: '#f6efe0' })}
    ${tree(580, 470, 1.05)}
    ${tree(660, 500, 0.9)}
    ${mGate(270, 548, 1.08)}
    <path d="M270 548 Q300 560 360 566 Q470 574 520 600 L170 600 Q210 570 246 548 Z" fill="#d8bd94"/>
    <path d="M276 552 Q350 574 460 600" fill="none" stroke="${P.c50}" stroke-width="5" opacity="0.55" stroke-dasharray="12 14" stroke-linecap="round"/>
    ${bush(690, 550, 1.1)}
    ${flock([150, 210, 500], 150, P.g600)}
  `,
})

/* Teachings */
images['images/teachings/prayer.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDawn)"/>
    ${arch(400, 560, 420, 470)}
    <path d="${archPath(400, 560, 380, 440)}" fill="${P.b700}" opacity="0.55"/>
    ${mBook(400, 330, 1.12)}
    ${candle(248, 500, 1.15)}
    ${candle(552, 500, 1.15)}
    <path d="M210 560 H590" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

images['images/teachings/mary.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gRose)"/>
    ${stars([[130, 120, 2.4, 0.7], [670, 100, 2, 0.65], [700, 220, 1.8, 0.5], [100, 250, 1.8, 0.55], [190, 60, 1.6, 0.5], [620, 40, 1.6, 0.5]], P.g200)}
    ${arch(400, 560, 440, 480)}
    <path d="${archPath(400, 560, 400, 450)}" fill="${P.b900}" opacity="0.6"/>
    ${mMary(400, 322, 1.6)}
    <path d="M230 560 H570" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

images['images/teachings/george.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDusk)"/>
    ${sun(400, 280, 110, { color: P.g400, rays: 20, opacity: 0.35 })}
    ${hill(500, '#350b0b', { amp: 0.8 })}
    ${hill(540, '#210606', { amp: 0.7 })}
    ${mShield(400, 300, 1.62)}
    ${flock([180, 250, 560], 160, P.g400)}
  `,
})

images['images/teachings/liturgy.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${arch(400, 560, 430, 480)}
    <path d="${archPath(400, 560, 390, 450)}" fill="${P.b800}" opacity="0.72"/>
    ${mChalice(400, 330, 1.5)}
    ${candle(240, 510, 1.05)}
    ${candle(560, 510, 1.05)}
    <path d="M220 560 H580" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

images['images/teachings/fasting.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDay)"/>
    ${sun(620, 150, 50, { color: P.g300, rays: 12, opacity: 0.45 })}
    <path d="M0 420 Q200 380 420 410 T800 400 L800 600 L0 600 Z" fill="#c9b18a" opacity="0.55"/>
    ${arch(400, 560, 430, 440)}
    <path d="${archPath(400, 560, 390, 410)}" fill="#6f7a4b" opacity="0.35"/>
    ${mBowl(380, 350, 1.32)}
    ${tree(140, 500, 0.9)}
    ${tree(660, 510, 0.95)}
  `,
})

images['images/teachings/psalms.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    <path d="M0 430 Q220 390 420 420 T800 410 L800 600 L0 600 Z" fill="#611717" opacity="0.5"/>
    ${arch(400, 560, 440, 470)}
    <path d="${archPath(400, 560, 400, 440)}" fill="${P.b800}" opacity="0.65"/>
    ${mLyre(400, 320, 1.42)}
    <path d="M235 560 H565" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

/* Events */
images['images/events/timkat.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gTeal)"/>
    ${sun(180, 170, 56, { color: P.g300, rays: 14, opacity: 0.45 })}
    ${hill(418, '#1d3f47', { amp: 0.9 })}
    ${sun(400, 210, 96, { color: P.g200, rays: 18, opacity: 0.3, glow: true })}
    ${mDove(400, 210, 1.15)}
    ${cross(400, 350, 1.35, P.g400)}
    ${waves(392)}
    ${bush(108, 420, 1.1, '#24474e')}
    ${bush(694, 420, 1.1, '#24474e')}
    ${stars([[600, 110, 2, 0.5], [680, 170, 1.6, 0.45], [100, 80, 1.8, 0.5]], P.g200)}
  `,
})

images['images/events/lent.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gRose)"/>
    ${sun(400, 250, 104, { color: P.g300, rays: 16, opacity: 0.3 })}
    ${hill(430, '#7a4a4a', { amp: 0.85 })}
    ${hill(490, '#4a1010', { amp: 0.9 })}
    ${cross(400, 330, 2.1, P.b950)}
    <path d="M400 382 Q420 430 472 452 Q440 440 446 470 Q400 436 354 470 Q360 440 328 452 Q380 430 400 382 Z" fill="${P.b950}" opacity="0.85"/>
    ${candle(150, 520, 1.35)}
    ${candle(650, 520, 1.35)}
    ${stars([[110, 100, 2, 0.55], [690, 90, 2.2, 0.55], [230, 60, 1.6, 0.45], [560, 130, 1.7, 0.45]], P.g200)}
  `,
})

images['images/events/fasika.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${sun(400, 250, 110, { color: P.g200, rays: 22, opacity: 0.35 })}
    ${mTomb(400, 548, 1.05)}
    ${tree(96, 512, 1)}
    ${tree(712, 520, 1.05)}
    ${flock([140, 220, 600, 680], 140, P.g400)}
  `,
})

images['images/events/filseta.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gRose)"/>
    ${sun(400, 260, 150, { color: P.g200, rays: 24, opacity: 0.25 })}
    <path d="M0 490 Q220 450 420 480 T800 470 L800 600 L0 600 Z" fill="#5a2c2c" opacity="0.6"/>
    ${mMary(400, 300, 1.55)}
    ${flowers(400, 548, 1.15)}
    ${stars([[110, 110, 2.2, 0.65], [690, 100, 2, 0.6], [180, 220, 1.7, 0.5], [640, 230, 1.8, 0.5], [90, 330, 1.5, 0.45], [710, 360, 1.6, 0.45]], P.g200)}
  `,
})

images['images/events/meskel.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDusk)"/>
    ${sun(400, 300, 140, { color: P.g500, rays: 22, opacity: 0.28 })}
    ${hill(470, '#350b0b', { amp: 0.85 })}
    ${hill(520, '#210606', { amp: 0.8 })}
    ${mFlame(400, 540, 1.3)}
    ${tree(110, 520, 1)}
    ${tree(700, 528, 1.05)}
    ${flock([180, 250, 570, 640], 150, P.g300)}
  `,
})

images['images/events/hidar.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${sun(400, 200, 120, { color: P.g200, rays: 18, opacity: 0.28 })}
    ${arch(400, 560, 500, 470)}
    <path d="${archPath(400, 560, 460, 440)}" fill="${P.b900}" opacity="0.6"/>
    ${mMary(400, 312, 1.5)}
    ${mUmbrella(180, 552, 0.95)}
    ${mUmbrella(620, 552, 0.95)}
    <path d="M250 556 H550" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

images['images/events/genna.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gNight)"/>
    ${stars([[110, 120, 2.4, 0.85], [194, 70, 1.8, 0.7], [650, 90, 2.2, 0.8], [712, 170, 1.8, 0.7], [560, 150, 1.8, 0.65], [90, 240, 1.6, 0.6], [690, 280, 1.9, 0.6], [300, 60, 1.6, 0.6]], P.g200)}
    ${mStar(400, 128, 0.72)}
    ${hill(458, '#2e1f18', { amp: 0.85 })}
    ${mCave(400, 552, 1.22)}
    ${tree(94, 520, 0.95, { leaf: '#3f3a30', leaf2: '#55503e' })}
    ${tree(704, 524, 1, { leaf: '#3f3a30', leaf2: '#55503e' })}
  `,
})

/* Gallery — grounds */
images['images/gallery/grounds-1.svg'] = images['images/home-welcome.svg']
images['images/gallery/grounds-2.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDawn)"/>
    ${sun(180, 170, 60, { color: P.g300, rays: 14, opacity: 0.45 })}
    ${hill(420, '#c9b18a', { amp: 0.8 })}
    ${hill(480, '#b39271', { amp: 0.85 })}
    <g transform="translate(580 500) scale(0.78)">
      <ellipse cx="0" cy="4" rx="66" ry="8" fill="${P.e900}" opacity="0.14"/>
      <rect x="-52" y="-8" width="104" height="9" rx="3" fill="${P.c300}"/>
      <rect x="-44" y="-14" width="88" height="6" rx="2.5" fill="${P.c200}"/>
      <path d="M-36 -14 V-70 Q-36 -80 -26 -80 H26 Q36 -80 36 -70 V-14 Z" fill="${P.c200}"/>
      <rect x="-36" y="-74" width="72" height="5" fill="${P.g500}"/>
      <path d="M-9 0 V-34 A9 9 0 0 1 9 -34 V0 Z" fill="${P.b800}" stroke="${P.g500}" stroke-width="2"/>
      <path d="M-26 -34 V-52 A5 5 0 0 1 -16 -52 V-34 Z" fill="${P.b700}"/>
      <path d="M16 -34 V-52 A5 5 0 0 1 26 -52 V-34 Z" fill="${P.b700}"/>
      <rect x="-44" y="-82" width="88" height="6" rx="2.5" fill="${P.g500}"/>
      <path d="M-40 -82 L-4 -136 Q0 -143 4 -136 L40 -82 Z" fill="url(#roofGold)"/>
      <path d="M0 -138 Q-7 -110 -28 -84 M0 -138 V-84 M0 -138 Q7 -110 28 -84" fill="none" stroke="${P.g600}" stroke-width="2" opacity="0.5"/>
      <line x1="0" y1="-140" x2="0" y2="-150" stroke="${P.g500}" stroke-width="3.5"/>
      ${cross(0, -160, 0.55, P.g500)}
    </g>
    ${church(280, 500, 1.15)}
    ${tree(100, 520, 1)}
    ${tree(430, 530, 0.9)}
    <path d="M110 580 Q300 540 520 566 Q680 582 800 560 L800 600 L0 600 L0 588 Z" fill="#d8bd94"/>
    ${flock([360, 420], 180, P.g600)}
  `,
})
images['images/gallery/grounds-3.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDusk)"/>
    ${sun(160, 220, 80, { color: P.g400, rays: 16, opacity: 0.4 })}
    ${hill(400, '#611717', { amp: 0.85 })}
    ${hill(470, '#350b0b', { amp: 0.85 })}
    <path d="M0 520 Q180 480 320 520 Q480 566 640 520 Q740 496 800 520 L800 600 L0 600 Z" fill="#8a6b4f"/>
    <path d="M0 560 Q180 530 340 560 Q500 596 660 556 Q740 538 800 556 L800 600 L0 600 Z" fill="#6b4a36"/>
    ${church(540, 500, 1.1, { wall: '#ecdfc8', wallShade: '#c9b18a' })}
    ${tree(200, 512, 1.25, { leaf: '#3f3a30', leaf2: '#55503e' })}
    ${tree(690, 520, 0.9, { leaf: '#3f3a30', leaf2: '#55503e' })}
    ${flock([250, 320, 400], 160, P.g300)}
  `,
})
images['images/gallery/grounds-4.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gRose)"/>
    ${sun(600, 160, 54, { color: P.g200, rays: 14, opacity: 0.4 })}
    ${hill(430, '#8a6b4f', { amp: 0.8 })}
    ${hill(490, '#6b4a36', { amp: 0.85 })}
    ${mGate(240, 548, 1)}
    ${church(540, 420, 0.82, { wall: '#f6efe0' })}
    ${tree(680, 492, 1.05)}
    ${bush(120, 540, 1.1)}
    <path d="M244 552 Q360 578 520 600 L180 600 Q206 574 232 552 Z" fill="#c9a978"/>
    <path d="M250 556 Q350 576 470 600" fill="none" stroke="${P.c50}" stroke-width="5" opacity="0.5" stroke-dasharray="12 14" stroke-linecap="round"/>
  `,
})

/* Gallery — liturgy */
images['images/gallery/liturgy-1.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${arch(400, 560, 440, 480)}
    <path d="${archPath(400, 560, 400, 450)}" fill="${P.b800}" opacity="0.7"/>
    ${mChalice(400, 326, 1.5)}
    ${candle(238, 512, 1.1)}
    ${candle(562, 512, 1.1)}
    <path d="M220 560 H580" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})
images['images/gallery/liturgy-2.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDawn)"/>
    ${arch(400, 560, 460, 480)}
    <path d="${archPath(400, 560, 420, 450)}" fill="${P.b700}" opacity="0.5"/>
    ${candle(280, 520, 2.15)}
    ${candle(520, 520, 2.15)}
    ${cross(400, 290, 1.5, P.g500)}
    <path d="M220 560 H580" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})
images['images/gallery/liturgy-3.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDusk)"/>
    ${sun(400, 280, 130, { color: P.g400, rays: 20, opacity: 0.25 })}
    ${arch(400, 580, 460, 500)}
    <path d="${archPath(400, 580, 420, 470)}" fill="${P.b900}" opacity="0.66"/>
    ${mCenser(400, 356, 1.62)}
    <path d="M235 580 H565" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})
images['images/gallery/liturgy-4.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${sun(400, 220, 110, { color: P.g200, rays: 18, opacity: 0.3 })}
    ${hill(470, '#611717', { amp: 0.8, opacity: 0.75 })}
    ${mUmbrella(400, 548, 1.65)}
    ${mUmbrella(170, 552, 0.95)}
    ${mUmbrella(630, 552, 0.95)}
    <path d="M0 548 H800" stroke="${P.g500}" stroke-width="4" opacity="0.5"/>
  `,
})

/* Gallery — feasts */
images['images/gallery/feasts-1.svg'] = images['images/events/timkat.svg']
images['images/gallery/feasts-2.svg'] = images['images/events/meskel.svg']
images['images/gallery/feasts-3.svg'] = images['images/events/genna.svg']
images['images/gallery/feasts-4.svg'] = images['images/events/fasika.svg']

/* Gallery — heritage */
images['images/gallery/heritage-1.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDawn)"/>
    ${sun(610, 150, 48, { color: P.g300, rays: 12, opacity: 0.4 })}
    ${hill(480, '#c9b18a', { amp: 0.8 })}
    ${mScroll(360, 300, 1.52)}
    ${tree(120, 520, 1.05)}
    ${tree(690, 530, 1)}
    ${bush(240, 548, 1.1)}
  `,
})
images['images/gallery/heritage-2.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gDusk)"/>
    ${sun(400, 280, 120, { color: P.g400, rays: 20, opacity: 0.3 })}
    ${hill(490, '#350b0b', { amp: 0.8 })}
    ${cross(400, 300, 3.1, P.g400)}
    ${candle(180, 528, 1.2)}
    ${candle(620, 528, 1.2)}
    <path d="M0 566 Q200 540 400 560 T800 556 L800 600 L0 600 Z" fill="#210606"/>
  `,
})
images['images/gallery/heritage-3.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gRose)"/>
    ${arch(400, 560, 454, 478)}
    <path d="${archPath(400, 560, 414, 448)}" fill="${P.b900}" opacity="0.62"/>
    ${mMary(400, 312, 1.62)}
    ${flowers(400, 552, 0.95)}
    ${stars([[130, 120, 2, 0.55], [672, 110, 2, 0.55], [690, 250, 1.6, 0.45], [112, 260, 1.6, 0.45]], P.g200)}
  `,
})
images['images/gallery/heritage-4.svg'] = svgDoc({
  body: `
    <rect x="0" y="0" width="800" height="600" fill="url(#gGolden)"/>
    ${sun(400, 260, 120, { color: P.g200, rays: 18, opacity: 0.28 })}
    ${arch(400, 560, 440, 470)}
    <path d="${archPath(400, 560, 400, 440)}" fill="${P.b800}" opacity="0.66"/>
    ${mLyre(400, 330, 1.5)}
    <path d="M240 560 H560" stroke="${P.g500}" stroke-width="4" opacity="0.7"/>
  `,
})

/* ------------------------------------------------------------------ */
/* Write SVGs                                                          */
/* ------------------------------------------------------------------ */

let count = 0
for (const [rel, svg] of Object.entries(images)) {
  const target = pub(rel)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, svg, 'utf8')
  count += 1
}

/* ------------------------------------------------------------------ */
/* Raster previews for teaching and event Article/Event structured data */
/* ------------------------------------------------------------------ */

for (const [rel, svg] of Object.entries(images)) {
  if (!/^images\/(teachings|events)\//.test(rel)) continue
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
  const target = pub(rel.replace(/\.svg$/, '.png'))
  await writeFile(target, png)
  count += 1
}

/* ------------------------------------------------------------------ */
/* Favicon                                                             */
/* ------------------------------------------------------------------ */

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#611717"/><stop offset="1" stop-color="#350b0b"/></linearGradient>
    <linearGradient id="fgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0dea3"/><stop offset="1" stop-color="#c69a3a"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="url(#fbg)"/>
  <rect x="4" y="4" width="56" height="56" rx="12" fill="none" stroke="url(#fgd)" stroke-width="2" opacity="0.85"/>
  <path d="M32 12 L35.2 20.6 L43 17.8 L39.6 26 L48 29 L39.6 32 L43 40.2 L35.2 37.4 L32 46 L28.8 37.4 L21 40.2 L24.4 32 L16 29 L24.4 26 L21 17.8 L28.8 20.6 Z" fill="url(#fgd)" opacity="0.22"/>
  <rect x="29.2" y="13" width="5.6" height="38" rx="2.8" fill="url(#fgd)"/>
  <rect x="21" y="24" width="22" height="5.6" rx="2.8" fill="url(#fgd)"/>
  <circle cx="32" cy="13" r="3.8" fill="#f0dea3"/>
  <circle cx="21" cy="26.8" r="3" fill="#e5c76e"/>
  <circle cx="43" cy="26.8" r="3" fill="#e5c76e"/>
</svg>
`
await writeFile(pub('favicon.svg'), favicon, 'utf8')
count += 1

const iconSizes = {
  'favicon-32.png': 32,
  'apple-touch-icon.png': 180,
  'icon-192.png': 192,
  'icon-512.png': 512,
}
for (const [name, size] of Object.entries(iconSizes)) {
  const png = new Resvg(favicon, { fitTo: { mode: 'width', value: size } }).render().asPng()
  await writeFile(pub(name), png)
  count += 1
}

/* ------------------------------------------------------------------ */
/* OG cover (PNG via resvg)                                            */
/* ------------------------------------------------------------------ */

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  ${defs}
  <rect width="1200" height="630" fill="url(#gDusk)"/>
  <circle cx="920" cy="300" r="300" fill="url(#glow)" opacity="0.7"/>
  <g opacity="0.5">
    ${stars([[120, 110, 2.4, 0.6], [260, 70, 1.8, 0.5], [520, 100, 2, 0.5], [1120, 130, 2, 0.55], [1080, 520, 1.8, 0.5], [600, 560, 1.6, 0.45]], P.g300)}
  </g>
  <path d="M0 470 C 220 420 420 480 640 450 S 1000 410 1200 460 L1200 630 L0 630 Z" fill="#350b0b"/>
  <path d="M0 530 C 260 500 480 560 760 530 S 1080 510 1200 540 L1200 630 L0 630 Z" fill="#210606"/>
  ${church(920, 520, 1.9, { wall: '#f3e8d3', wallShade: '#cdb48c' })}
  ${tree(1120, 558, 1.35, { leaf: '#4d5238', leaf2: '#60674a' })}
  <rect x="0" y="0" width="1200" height="26" fill="#210606"/>
  <rect x="0" y="604" width="1200" height="26" fill="#210606"/>
  <g>
    ${Array.from({ length: 46 }, (_, i) => {
      const x = 13 + i * 26
      const band = (y) =>
        `<path d="M${x} ${y + 5} l9 7 l-9 7 l-9 -7z" fill="${P.g400}"/><path d="M${x} ${y + 9} l4.5 3 l-4.5 3 l-4.5 -3z" fill="${P.b700}"/>`
      return band(0) + band(604)
    }).join('')}
    <rect x="0" y="24" width="1200" height="3" fill="${P.g600}"/>
    <rect x="0" y="603" width="1200" height="3" fill="${P.g600}"/>
  </g>
  <rect x="78" y="148" width="8" height="8" fill="${P.g400}" transform="rotate(45 82 152)"/>
  <text x="102" y="158" font-family="DejaVu Sans, sans-serif" font-size="19" font-weight="bold" letter-spacing="5" fill="#e5c76e">ETHIOPIAN ORTHODOX TEWAHEDO MONASTERY</text>
  <text x="78" y="256" font-family="DejaVu Serif, serif" font-size="64" font-weight="bold" fill="#fdfbf6">St. Tsadkane</text>
  <text x="78" y="330" font-family="DejaVu Serif, serif" font-size="64" font-weight="bold" fill="#fdfbf6">Mariam Monastery</text>
  <line x1="78" y1="390" x2="470" y2="390" stroke="#c69a3a" stroke-width="3"/>
  <text x="78" y="446" font-family="DejaVu Sans, sans-serif" font-size="27" fill="#fbf8f1" opacity="0.9">Prayer · Liturgy · Teaching · Pilgrimage</text>
  <text x="78" y="498" font-family="DejaVu Sans, sans-serif" font-size="21" letter-spacing="2" fill="#e5c76e" opacity="0.9">A place of prayer and peace in Ethiopia</text>
</svg>
`
const ogPng = new Resvg(ogSvg, {
  font: {
    loadSystemFonts: true,
    defaultFontFamily: 'DejaVu Sans',
    serifFamily: 'DejaVu Serif',
  },
  fitTo: { mode: 'width', value: 1200 },
}).render().asPng()
await writeFile(pub('images/og-cover.png'), ogPng)
count += 1

/* ------------------------------------------------------------------ */
/* Audio — gentle generated tones (30s, 8kHz, 16-bit mono WAV)         */
/* ------------------------------------------------------------------ */

function makeWav({ root, third, fifth, chimeEvery = 5, chimeNote = 440, amp = 0.24, seconds = 30, sr = 8000 }) {
  const total = seconds * sr
  const data = Buffer.alloc(44 + total * 2)
  data.write('RIFF', 0)
  data.writeUInt32LE(36 + total * 2, 4)
  data.write('WAVE', 8)
  data.write('fmt ', 12)
  data.writeUInt32LE(16, 16)
  data.writeUInt16LE(1, 20)
  data.writeUInt16LE(1, 22)
  data.writeUInt32LE(sr, 24)
  data.writeUInt32LE(sr * 2, 28)
  data.writeUInt16LE(2, 32)
  data.writeUInt16LE(16, 34)
  data.write('data', 36)
  data.writeUInt32LE(total * 2, 40)

  const freqs = [root, third, fifth]
  for (let i = 0; i < total; i++) {
    const t = i / sr
    const vibrato = 1 + 0.0015 * Math.sin(2 * Math.PI * 0.18 * t)
    let v = 0
    for (let k = 0; k < freqs.length; k++) {
      const f = freqs[k] * vibrato
      const weight = [0.5, 0.3, 0.2][k]
      v += weight * Math.sin(2 * Math.PI * f * t)
      v += weight * 0.22 * Math.sin(2 * Math.PI * f * 2 * t + 0.4)
    }
    const swell = 0.55 + 0.45 * Math.sin(2 * Math.PI * (t / 12) - Math.PI / 2)
    v *= 0.55 * swell

    const phase = t % chimeEvery
    const chimeEnv = Math.exp(-phase * 1.25) * (1 - Math.exp(-phase * 70))
    const chime =
      chimeEnv * 0.3 * Math.sin(2 * Math.PI * chimeNote * phase) +
      chimeEnv * 0.12 * Math.sin(2 * Math.PI * chimeNote * 2 * phase)

    let sample = (v + chime) * amp
    const fade = Math.min(1, i / (0.4 * sr), (total - i) / (0.4 * sr))
    sample *= fade
    sample = Math.max(-1, Math.min(1, sample))
    data.writeInt16LE(Math.round(sample * 32767), 44 + i * 2)
  }
  return data
}

const audioTracks = {
  'audio/lords-prayer-meditation.wav': { root: 220, third: 277.18, fifth: 329.63, chimeEvery: 8, chimeNote: 440 },
  'audio/mary-intercessor.wav': { root: 261.63, third: 311.13, fifth: 392, chimeEvery: 6, chimeNote: 523.25 },
  'audio/fasting-and-the-heart.wav': { root: 196, third: 233.08, fifth: 293.66, chimeEvery: 7.5, chimeNote: 392 },
  'audio/psalmody-in-daily-life.wav': { root: 293.66, third: 349.23, fifth: 440, chimeEvery: 5, chimeNote: 587.33 },
}

for (const [rel, cfg] of Object.entries(audioTracks)) {
  const target = pub(rel)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, makeWav(cfg))
  count += 1
}

console.log(`Generated ${count} assets in public/ (${Object.keys(images).length} illustrations, OG image, favicon + PNG icons, teaching/event PNG previews, ${Object.keys(audioTracks).length} audio tracks).`)
