/**
 * Koleksi Ikon 3D Modern (Clay / Glassmorphic Volumetric SVG)
 * Pencahayaan seragam dari kiri-atas (135°), lengkap dengan bevel kedalaman,
 * pantulan cahaya specular, bayangan lembut, dan partikel energi melayang.
 *
 * Seluruh ID gradien mengacu ke src/components/Icon3DDefs.astro.
 */

export type Icon3DTone =
  | "emerald"
  | "rainbow"
  | "teal"
  | "bubble"
  | "sky"
  | "crimson"
  | "amber"
  | "indigo"
  | "violet"
  | "ocean";

export interface Icon3DEntry {
  tone: Icon3DTone;
  compact?: boolean;
  svg: string;
}

// Helper reusable 4-point sparkle star path
const sp = (cx: number, cy: number, r: number, fill: string, cls: string) => {
  const i = r * 0.28;
  return `<path class="${cls}" d="M${cx} ${cy - r} L${cx + i} ${cy - i} L${cx + r} ${cy} L${cx + i} ${cy + i} L${cx} ${cy + r} L${cx - i} ${cy + i} L${cx - r} ${cy} L${cx - i} ${cy - i} Z" fill="${fill}"/>`;
};

const dot = (cx: number, cy: number, r: number, fill: string, cls: string) =>
  `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;

export const ICONS_3D = {
  /* ─── 1. TANDA CENTANG (3D Glossy Emerald Check Orb) ──────────────────── */
  "check-circle-2": {
    tone: "emerald",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="3.2" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17.5" fill="url(#i3d-emerald-bevel)"/>
      <circle cx="24" cy="22.5" r="17.5" fill="url(#i3d-emerald)"/>
      <ellipse cx="18.5" cy="13.5" rx="8.5" ry="4.5" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <circle cx="24" cy="22.5" r="16.5" stroke="url(#i3d-rim)" stroke-width="1.4" opacity="0.65"/>
      <path d="M15.5 23.2 L21.4 29.2 L33 16.8" stroke="#065F46" stroke-opacity="0.32" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 1.6)"/>
      <path d="M15.5 23.2 L21.4 29.2 L33 16.8" stroke="url(#i3d-white-gloss)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(40.5, 9, 4.4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7.5, 11, 2.3, "url(#i3d-spark-mint)", "i3d-p2")}
      ${dot(42, 33, 1.8, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  /* ─── 2. BINTANG PELANGI (3D Rainbow Star / Award) ────────────────────── */
  award: {
    tone: "rainbow",
    svg: `
      <ellipse cx="24" cy="44" rx="13" ry="3" fill="url(#i3d-ground)"/>
      <path d="M24 6 L29.2 16.7 L41 18.3 L32.4 26.6 L34.5 38.4 L24 32.8 L13.5 38.4 L15.6 26.6 L7 18.3 L18.8 16.7 Z" transform="translate(0 2.6)" fill="url(#i3d-rainbow-bevel)" opacity="0.85"/>
      <path d="M24 4.5 L29.3 15.6 L41.5 17.3 L32.6 25.9 L34.8 38 L24 32.2 L13.2 38 L15.4 25.9 L6.5 17.3 L18.7 15.6 Z" fill="url(#i3d-rainbow)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <path d="M24 6.2 L28.4 16.2 L19.2 21.5 L8.6 17.8 L19.4 16.2 Z" fill="url(#i3d-gloss)"/>
      <path d="M24 14.5 L26.5 19.8 L32.2 20.6 L28 24.6 L29 30.2 L24 27.5 L19 30.2 L20 24.6 L15.8 20.6 L21.5 19.8 Z" fill="url(#i3d-white-gloss)" opacity="0.55"/>
      <path d="M16 37 L18.5 43.5 L24 40 L29.5 43.5 L32 37" fill="url(#i3d-ocean)" opacity="0.9"/>
      ${sp(41, 8, 4.5, "url(#i3d-spark-gold)", "i3d-p1")}
      ${sp(7, 10, 3.2, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(42, 34, 2.1, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  /* ─── 3. TARGET PELANGI (3D Rainbow Bullseye) ─────────────────────────── */
  target: {
    tone: "rainbow",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-rainbow-bevel)" opacity="0.78"/>
      <circle cx="24" cy="23" r="17" fill="url(#i3d-rainbow)"/>
      <circle cx="24" cy="23" r="12" fill="url(#i3d-white-gloss)"/>
      <circle cx="24" cy="23" r="7.5" fill="url(#i3d-crimson)"/>
      <circle cx="24" cy="23" r="3.4" fill="url(#i3d-white-gloss)"/>
      <ellipse cx="18" cy="13" rx="8" ry="3.8" transform="rotate(-28 18 13)" fill="url(#i3d-gloss)"/>
      <path d="M26 21 L40 7" stroke="url(#i3d-amber)" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M36 5.5 L40.5 6.5 L41.5 11" fill="url(#i3d-spark-gold)"/>
      ${sp(9, 10, 3.6, "url(#i3d-spark-cyan)", "i3d-p1")}
      ${dot(42, 24, 2, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(10, 37, 1.8, "url(#i3d-spark-gold)", "i3d-p3")}
    `,
  },

  /* ─── 4. GELEMBUNG OBROLAN BERGELOMBANG (3D Wavy Chat Bubble) ──────────── */
  "message-circle": {
    tone: "bubble",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13" ry="3" fill="url(#i3d-ground)"/>
      <path d="M24 8 C35 8 42.5 14.5 42.5 23.2 C42.5 31.8 35 38.2 24 38.2 C20.8 38.2 17.8 37.6 15.1 36.5 L7.5 40.5 C6.4 41 5.4 40 6 39 L9.2 32.8 C6.8 30 5.5 26.8 5.5 23.2 C5.5 14.5 13 8 24 8 Z" transform="translate(0 2.5)" fill="url(#i3d-bubble-bevel)"/>
      <path d="M24 6.5 C34.8 6.5 42.5 13 42.5 21.8 C42.5 30.4 34.8 36.8 24 36.8 C20.8 36.8 17.8 36.2 15.1 35.1 L7.5 39.2 C6.4 39.7 5.4 38.7 6 37.7 L9.2 31.4 C6.8 28.6 5.5 25.4 5.5 21.8 C5.5 13 13.2 6.5 24 6.5 Z" fill="url(#i3d-bubble)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="9" ry="4" transform="rotate(-18 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <path d="M13 22 Q16.5 17.5 20 22 T27 22 T34.5 21.5" stroke="#0369A1" stroke-opacity="0.28" stroke-width="4.2" stroke-linecap="round" fill="none" transform="translate(0 1.4)"/>
      <path d="M13 22 Q16.5 17.5 20 22 T27 22 T34.5 21.5" stroke="url(#i3d-white-gloss)" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      ${sp(41, 8, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 10, 2.2, "url(#i3d-spark-cyan)", "i3d-p2")}
      ${dot(41.5, 34, 1.8, "url(#i3d-spark-mint)", "i3d-p3")}
    `,
  },

  /* ─── 5. AWAN SINKRONISASI (3D Sync Cloud / Network) ──────────────────── */
  network: {
    tone: "sky",
    svg: `
      <ellipse cx="24" cy="42.5" rx="15" ry="3" fill="url(#i3d-ground)"/>
      <path d="M14 36 C8.5 36 4.5 31.8 4.5 26.8 C4.5 22.4 7.7 18.7 12 17.9 C13.7 12.2 19 8.2 25.2 8.2 C32.6 8.2 38.6 13.9 39.2 21.1 C42.6 22.2 44.8 25.2 44.8 28.8 C44.8 32.9 41.3 36 37 36 Z" transform="translate(0 2.6)" fill="url(#i3d-cloud-bevel)"/>
      <path d="M14 34.5 C8.5 34.5 4.5 30.3 4.5 25.3 C4.5 20.9 7.7 17.2 12 16.4 C13.7 10.7 19 6.7 25.2 6.7 C32.6 6.7 38.6 12.4 39.2 19.6 C42.6 20.7 44.8 23.7 44.8 27.3 C44.8 31.4 41.3 34.5 37 34.5 Z" fill="url(#i3d-cloud)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="22" cy="14" rx="8.5" ry="4.2" transform="rotate(-14 22 14)" fill="#FFFFFF" opacity="0.82"/>
      <path d="M18.5 24.5 A6.2 6.2 0 0 1 28.5 19.8" stroke="url(#i3d-sky)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M27.5 16.5 L30.8 19.8 L26.3 21.5" fill="url(#i3d-sky)"/>
      <path d="M29.5 26.2 A6.2 6.2 0 0 1 19.5 30.5" stroke="url(#i3d-teal)" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M20.5 33.4 L17.2 30.1 L21.7 28.4" fill="url(#i3d-teal)"/>
      ${sp(41.5, 9.5, 4, "url(#i3d-spark-cyan)", "i3d-p1")}
      ${dot(7.5, 11, 2.2, "url(#i3d-spark-gold)", "i3d-p2")}
      ${dot(43, 36, 1.8, "url(#i3d-spark-mint)", "i3d-p3")}
    `,
  },

  /* ─── 6. GLOBE / PORTAL DIGITAL (3D Orbital Sync Globe) ───────────────── */
  globe: {
    tone: "sky",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13.5" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.2" r="16.5" fill="url(#i3d-sky-bevel)"/>
      <circle cx="24" cy="22.8" r="16.5" fill="url(#i3d-sky)"/>
      <ellipse cx="24" cy="22.8" rx="7.6" ry="16" stroke="url(#i3d-white-gloss)" stroke-width="2.2" fill="none" opacity="0.88"/>
      <path d="M8.5 19.5 H39.5 M8.5 26.2 H39.5" stroke="url(#i3d-white-gloss)" stroke-width="2" stroke-linecap="round" opacity="0.82"/>
      <ellipse cx="24" cy="22.8" rx="20.5" ry="6.6" transform="rotate(-18 24 22.8)" stroke="url(#i3d-spark-cyan)" stroke-width="2.4" fill="none" opacity="0.9"/>
      <ellipse cx="17.5" cy="14" rx="7.5" ry="4" transform="rotate(-26 17.5 14)" fill="url(#i3d-gloss)"/>
      ${sp(42, 10, 3.9, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 30, 2.4, "url(#i3d-spark-mint)", "i3d-p2")}
      ${dot(40, 35, 1.9, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  /* ─── 7. KALENDER TEAL (3D Teal Calendar + Mini Clock) ────────────────── */
  "calendar-clock": {
    tone: "teal",
    svg: `
      <ellipse cx="23" cy="43.5" rx="15" ry="3" fill="url(#i3d-ground)"/>
      <rect x="6.5" y="13" width="32" height="28.5" rx="7.5" fill="url(#i3d-teal-bevel)"/>
      <rect x="6.5" y="10.5" width="32" height="28.5" rx="7.5" fill="url(#i3d-teal-sheet)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <path d="M6.5 18 C6.5 13.8 9.8 10.5 14 10.5 H31 C35.2 10.5 38.5 13.8 38.5 18 V20.5 H6.5 Z" fill="url(#i3d-teal)"/>
      <rect x="9" y="12" width="16" height="4" rx="2" fill="url(#i3d-gloss)"/>
      <rect x="13.5" y="6.2" width="4.4" height="8" rx="2.2" fill="url(#i3d-sky)"/>
      <rect x="27" y="6.2" width="4.4" height="8" rx="2.2" fill="url(#i3d-sky)"/>
      <circle cx="14.2" cy="26.2" r="2.2" fill="url(#i3d-teal)"/>
      <circle cx="22.5" cy="26.2" r="2.2" fill="url(#i3d-teal)"/>
      <circle cx="30.8" cy="26.2" r="2.2" fill="url(#i3d-teal)" opacity="0.5"/>
      <circle cx="14.2" cy="33" r="2.2" fill="url(#i3d-teal)" opacity="0.55"/>
      <circle cx="22.5" cy="33" r="2.2" fill="url(#i3d-amber)"/>
      <circle cx="35.5" cy="34.5" r="8.2" fill="url(#i3d-ocean-bevel)"/>
      <circle cx="35.5" cy="33" r="8.2" fill="url(#i3d-ocean)" stroke="#FFFFFF" stroke-width="1.6"/>
      <path d="M35.5 29 V33 L38.4 34.8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(42, 7.5, 4.1, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(4.5, 16, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
      ${dot(9, 41, 1.6, "url(#i3d-spark-mint)", "i3d-p3")}
    `,
  },

  calendar: {
    tone: "teal",
    svg: `
      <ellipse cx="24" cy="43.5" rx="15" ry="3" fill="url(#i3d-ground)"/>
      <rect x="7.5" y="13" width="33" height="28.5" rx="7.5" fill="url(#i3d-teal-bevel)"/>
      <rect x="7.5" y="10.5" width="33" height="28.5" rx="7.5" fill="url(#i3d-teal-sheet)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <path d="M7.5 18 C7.5 13.8 10.8 10.5 15 10.5 H33 C37.2 10.5 40.5 13.8 40.5 18 V20.5 H7.5 Z" fill="url(#i3d-teal)"/>
      <rect x="10" y="12" width="16" height="4" rx="2" fill="url(#i3d-gloss)"/>
      <rect x="14.5" y="6.2" width="4.5" height="8" rx="2.25" fill="url(#i3d-sky)"/>
      <rect x="29" y="6.2" width="4.5" height="8" rx="2.25" fill="url(#i3d-sky)"/>
      <rect x="13" y="25" width="5.5" height="5" rx="1.6" fill="url(#i3d-teal)"/>
      <rect x="21.2" y="25" width="5.5" height="5" rx="1.6" fill="url(#i3d-teal)"/>
      <rect x="29.4" y="25" width="5.5" height="5" rx="1.6" fill="url(#i3d-amber)"/>
      <rect x="13" y="32" width="5.5" height="4.6" rx="1.6" fill="url(#i3d-teal)" opacity="0.5"/>
      <rect x="21.2" y="32" width="5.5" height="4.6" rx="1.6" fill="url(#i3d-emerald)"/>
      ${sp(42, 7.5, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(5, 16, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  /* ─── 8. CLOCK (3D Luminous Teal-Aqua Clock) ──────────────────────────── */
  clock: {
    tone: "teal",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-teal-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-teal)"/>
      <circle cx="24" cy="22.8" r="12.5" fill="url(#i3d-teal-sheet)"/>
      <ellipse cx="19" cy="14" rx="7" ry="3.2" transform="rotate(-24 19 14)" fill="url(#i3d-gloss)"/>
      <circle cx="24" cy="13.5" r="1.4" fill="url(#i3d-teal)" opacity="0.6"/>
      <circle cx="33.3" cy="22.8" r="1.4" fill="url(#i3d-teal)" opacity="0.6"/>
      <circle cx="24" cy="32" r="1.4" fill="url(#i3d-teal)" opacity="0.6"/>
      <circle cx="14.7" cy="22.8" r="1.4" fill="url(#i3d-teal)" opacity="0.6"/>
      <path d="M24 16 V22.8 L29.4 26" stroke="url(#i3d-ocean)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="24" cy="22.8" r="2.6" fill="url(#i3d-crimson)"/>
      ${sp(41, 9, 4, "url(#i3d-spark-cyan)", "i3d-p1")}
      ${dot(7, 12, 2.1, "url(#i3d-spark-gold)", "i3d-p2")}
      ${dot(42, 34, 1.8, "url(#i3d-spark-mint)", "i3d-p3")}
    `,
  },

  /* ─── 9. PANEL KONTROL / PERINGATAN MERAH MELINGKAR (3D Red Shield/Orb) ─ */
  "shield-alert": {
    tone: "crimson",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-crimson-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-crimson)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="8.5" ry="4.2" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <path d="M24 12 L33.5 16 V23.2 C33.5 28.8 29.3 33.2 24 35 C18.7 33.2 14.5 28.8 14.5 23.2 V16 Z" fill="url(#i3d-white-gloss)" opacity="0.24"/>
      <rect x="21.5" y="13.8" width="5" height="11.2" rx="2.5" fill="url(#i3d-white-gloss)"/>
      <circle cx="24" cy="30.2" r="2.8" fill="url(#i3d-white-gloss)"/>
      <path d="M7.5 16 A17.5 17.5 0 0 1 13.5 8.5" stroke="#FECDD3" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"/>
      ${sp(41.5, 8.5, 4.3, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 28, 2.1, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(42, 34, 1.9, "url(#i3d-spark-gold)", "i3d-p3")}
    `,
  },

  "shield-off": {
    tone: "crimson",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13.5" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-crimson-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-crimson)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="8" ry="4" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <rect x="16.5" y="21.2" width="15" height="11.5" rx="3.4" fill="url(#i3d-white-gloss)"/>
      <path d="M19.5 21.2 V17.5 A4.5 4.5 0 0 1 28.5 17.5 V21.2" stroke="url(#i3d-white-gloss)" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      <circle cx="24" cy="26.8" r="2" fill="url(#i3d-crimson)"/>
      <path d="M13 33.8 L35 11.8" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" opacity="0.9"/>
      ${sp(41.5, 8.5, 4, "url(#i3d-spark-pink)", "i3d-p1")}
      ${dot(7, 11, 2, "url(#i3d-spark-gold)", "i3d-p2")}
      ${dot(42, 34, 1.8, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  x: {
    tone: "crimson",
    svg: `
      <circle cx="24" cy="25.5" r="17.5" fill="url(#i3d-crimson-bevel)"/>
      <circle cx="24" cy="22.8" r="17.5" fill="url(#i3d-crimson)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="8" ry="4" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <path d="M17.5 16.3 L30.5 29.3 M30.5 16.3 L17.5 29.3" stroke="url(#i3d-white-gloss)" stroke-width="4.8" stroke-linecap="round"/>
      ${sp(40.5, 9, 3.6, "url(#i3d-spark-pink)", "i3d-p1")}
    `,
  },

  /* ─── 10. PETIR ENERGI (3D Electric Amber-Gold Bolt) ───────────────────── */
  zap: {
    tone: "amber",
    svg: `
      <ellipse cx="24" cy="43.5" rx="12" ry="2.8" fill="url(#i3d-ground)"/>
      <path d="M27.5 6 L10.5 26.5 H22.8 L19.5 42.5 L37.5 21 H25.2 Z" transform="translate(0 2.4)" fill="url(#i3d-amber-bevel)"/>
      <path d="M27.5 4.8 L10.5 25.3 H22.8 L19.5 41.2 L37.5 19.8 H25.2 Z" fill="url(#i3d-amber)" stroke="url(#i3d-rim)" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M26.5 8 L14 23.2 H21.5 L24 12 Z" fill="url(#i3d-gloss)"/>
      ${sp(40.5, 10, 4.4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${sp(8.5, 12, 3.1, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(38.5, 34, 2.2, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  /* ─── 11. FOLDER 3D (Amber-Gold Open Folder) ──────────────────────────── */
  "folder-open": {
    tone: "amber",
    svg: `
      <ellipse cx="24" cy="42.5" rx="16" ry="3" fill="url(#i3d-ground)"/>
      <path d="M6 15 C6 11.7 8.7 9 12 9 H18.5 L22 13 H36 C39.3 13 42 15.7 42 19 V34.5 C42 37.8 39.3 40.5 36 40.5 H12 C8.7 40.5 6 37.8 6 34.5 Z" fill="url(#i3d-amber-back)"/>
      <rect x="11" y="13.5" width="26" height="16" rx="3.5" fill="url(#i3d-paper)"/>
      <path d="M15.5 18 H32.5" stroke="url(#i3d-sky)" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
      <path d="M15.5 22.5 H27" stroke="url(#i3d-indigo)" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
      <path d="M5.5 24 C5.5 21.5 7.5 19.5 10 19.5 H38 C40.5 19.5 42.5 21.5 42.5 24 L40 35.5 C39.5 38.2 37.2 40 34.5 40 H13.5 C10.8 40 8.5 38.2 8 35.5 Z" transform="translate(0 1.8)" fill="url(#i3d-amber-bevel)" opacity="0.6"/>
      <path d="M5.5 23 C5.5 20.5 7.5 18.5 10 18.5 H38 C40.5 18.5 42.5 20.5 42.5 23 L40 34.5 C39.5 37.2 37.2 39 34.5 39 H13.5 C10.8 39 8.5 37.2 8 34.5 Z" fill="url(#i3d-amber)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <rect x="9.5" y="21" width="20" height="4.5" rx="2.25" fill="url(#i3d-gloss)"/>
      ${sp(41.5, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 12, 2, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(43, 35, 1.7, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  "folder-kanban": {
    tone: "amber",
    svg: `
      <ellipse cx="24" cy="42.5" rx="16" ry="3" fill="url(#i3d-ground)"/>
      <path d="M6 15 C6 11.7 8.7 9 12 9 H18.5 L22 13 H36 C39.3 13 42 15.7 42 19 V34.5 C42 37.8 39.3 40.5 36 40.5 H12 C8.7 40.5 6 37.8 6 34.5 Z" fill="url(#i3d-amber-back)"/>
      <rect x="6" y="18.5" width="36" height="20.5" rx="6" fill="url(#i3d-amber)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <rect x="13" y="23.5" width="5" height="10" rx="2.5" fill="url(#i3d-white-gloss)"/>
      <rect x="21.5" y="23.5" width="5" height="6.8" rx="2.5" fill="url(#i3d-white-gloss)" opacity="0.9"/>
      <rect x="30" y="23.5" width="5" height="12" rx="2.5" fill="url(#i3d-white-gloss)"/>
      <rect x="9.5" y="20" width="18" height="3.5" rx="1.75" fill="url(#i3d-gloss)"/>
      ${sp(41, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 11.5, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  /* ─── 12. DOKUMEN & FORMULIR (3D Glossy Sheets) ────────────────────────── */
  "file-text": {
    tone: "indigo",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="10.5" y="9" width="27" height="32.5" rx="6" fill="url(#i3d-indigo-bevel)" opacity="0.5"/>
      <path d="M16.5 6.5 H29 L37.5 15 V33.5 C37.5 36.8 34.8 39.5 31.5 39.5 H16.5 C13.2 39.5 10.5 36.8 10.5 33.5 V12.5 C10.5 9.2 13.2 6.5 16.5 6.5 Z" fill="url(#i3d-paper)" stroke="#C7D2FE" stroke-width="1"/>
      <path d="M29 6.5 L37.5 15 H32 C30.3 15 29 13.7 29 12 Z" fill="url(#i3d-paper-fold)"/>
      <rect x="16" y="19" width="16" height="3.3" rx="1.65" fill="url(#i3d-indigo)"/>
      <rect x="16" y="25.2" width="16" height="3.3" rx="1.65" fill="url(#i3d-sky)"/>
      <rect x="16" y="31.4" width="10.5" height="3.3" rx="1.65" fill="url(#i3d-teal)"/>
      <rect x="12.5" y="8.5" width="14" height="5" rx="2.5" fill="url(#i3d-gloss)"/>
      ${sp(40.5, 9, 3.8, "url(#i3d-spark-cyan)", "i3d-p1")}
      ${dot(7.5, 16, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  "file-check-2": {
    tone: "emerald",
    svg: `
      <ellipse cx="23" cy="43.5" rx="13.5" ry="2.8" fill="url(#i3d-ground)"/>
      <path d="M15.5 7.5 H28 L36 15.5 V34 C36 37.2 33.4 39.8 30.2 39.8 H15.5 C12.3 39.8 9.7 37.2 9.7 34 V13.3 C9.7 10.1 12.3 7.5 15.5 7.5 Z" fill="url(#i3d-paper)" stroke="#A7F3D0" stroke-width="1"/>
      <path d="M28 7.5 L36 15.5 H31 C29.3 15.5 28 14.2 28 12.5 Z" fill="url(#i3d-emerald)"/>
      <rect x="15" y="18.5" width="13" height="3" rx="1.5" fill="url(#i3d-sky)" opacity="0.8"/>
      <rect x="15" y="24.2" width="10" height="3" rx="1.5" fill="url(#i3d-teal)" opacity="0.65"/>
      <circle cx="34.5" cy="34.2" r="9.2" fill="url(#i3d-emerald-bevel)"/>
      <circle cx="34.5" cy="32.4" r="9.2" fill="url(#i3d-emerald)" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M30.5 32.6 L33.4 35.5 L38.8 29.6" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(41, 8, 4.1, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 15, 2, "url(#i3d-spark-mint)", "i3d-p2")}
    `,
  },

  "file-spreadsheet": {
    tone: "emerald",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13.5" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="10.5" y="9" width="27" height="32.5" rx="6" fill="url(#i3d-emerald-bevel)"/>
      <rect x="10.5" y="6.8" width="27" height="32.5" rx="6" fill="url(#i3d-emerald)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <rect x="15.5" y="15.5" width="17" height="17" rx="3" fill="url(#i3d-white-gloss)"/>
      <path d="M15.5 21.5 H32.5 M15.5 27 H32.5 M22.5 15.5 V32.5" stroke="#10B981" stroke-width="2" opacity="0.8"/>
      <rect x="12.5" y="8.5" width="15" height="4" rx="2" fill="url(#i3d-gloss)"/>
      ${sp(41, 9, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 15, 2, "url(#i3d-spark-mint)", "i3d-p2")}
    `,
  },

  "clipboard-list": {
    tone: "indigo",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="10" y="12.5" width="28" height="30" rx="6.5" fill="url(#i3d-indigo-bevel)"/>
      <rect x="10" y="10" width="28" height="30" rx="6.5" fill="url(#i3d-indigo)"/>
      <rect x="13.5" y="14.5" width="21" height="22" rx="3.5" fill="url(#i3d-paper)"/>
      <rect x="17.5" y="6" width="13" height="7" rx="3.5" fill="url(#i3d-amber)" stroke="#FFFFFF" stroke-width="1"/>
      <circle cx="18.2" cy="21" r="1.8" fill="url(#i3d-emerald)"/>
      <rect x="22" y="19.6" width="9" height="2.8" rx="1.4" fill="url(#i3d-indigo)" opacity="0.75"/>
      <circle cx="18.2" cy="26.5" r="1.8" fill="url(#i3d-sky)"/>
      <rect x="22" y="25.1" width="9" height="2.8" rx="1.4" fill="url(#i3d-sky)" opacity="0.75"/>
      <circle cx="18.2" cy="32" r="1.8" fill="url(#i3d-amber)"/>
      <rect x="22" y="30.6" width="7" height="2.8" rx="1.4" fill="url(#i3d-teal)" opacity="0.75"/>
      ${sp(41.5, 9, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 16, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  "clipboard-check": {
    tone: "emerald",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="10" y="12.5" width="28" height="30" rx="6.5" fill="url(#i3d-teal-bevel)"/>
      <rect x="10" y="10" width="28" height="30" rx="6.5" fill="url(#i3d-teal)"/>
      <rect x="13.5" y="14.5" width="21" height="22" rx="3.5" fill="url(#i3d-paper)"/>
      <rect x="17.5" y="6" width="13" height="7" rx="3.5" fill="url(#i3d-sky)" stroke="#FFFFFF" stroke-width="1"/>
      <path d="M18.2 26 L22.2 30 L30.2 21.5" stroke="url(#i3d-emerald)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(41, 8.5, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 16, 2, "url(#i3d-spark-mint)", "i3d-p2")}
    `,
  },

  "book-open-check": {
    tone: "violet",
    svg: `
      <ellipse cx="24" cy="42.5" rx="16.5" ry="3" fill="url(#i3d-ground)"/>
      <path d="M5.5 14.5 C5.5 12 7.5 10 10 10 C15 10 20 11.2 24 14.5 C28 11.2 33 10 38 10 C40.5 10 42.5 12 42.5 14.5 V34 C42.5 36.2 40.7 38 38.5 38 C33.5 38 28.5 39 24 41.5 C19.5 39 14.5 38 9.5 38 C7.3 38 5.5 36.2 5.5 34 Z" transform="translate(0 2.2)" fill="url(#i3d-indigo-bevel)"/>
      <path d="M5.5 13 C5.5 10.5 7.5 8.5 10 8.5 C15 8.5 20 9.8 24 13 V39.5 C19.5 37 14.5 36 9.5 36 C7.3 36 5.5 34.2 5.5 32 Z" fill="url(#i3d-violet)"/>
      <path d="M42.5 13 C42.5 10.5 40.5 8.5 38 8.5 C33 8.5 28 9.8 24 13 V39.5 C28.5 37 33.5 36 38.5 36 C40.7 36 42.5 34.2 42.5 32 Z" fill="url(#i3d-indigo)"/>
      <path d="M9.5 13 C14 13 18.5 14 21.8 16.5 V33.8 C18.2 32 14 31.4 9.5 31.4 Z" fill="url(#i3d-paper)"/>
      <path d="M38.5 13 C34 13 29.5 14 26.2 16.5 V33.8 C29.8 32 34 31.4 38.5 31.4 Z" fill="url(#i3d-paper)"/>
      <path d="M12.5 19.5 H19 M12.5 24 H18.5" stroke="url(#i3d-violet)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M29.2 22.8 L31.8 25.4 L36.6 19.8" stroke="url(#i3d-emerald)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(41, 7.5, 4.2, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 7.5, 2.2, "url(#i3d-spark-pink)", "i3d-p2")}
      ${dot(43, 35, 1.8, "url(#i3d-spark-cyan)", "i3d-p3")}
    `,
  },

  "book-open": {
    tone: "violet",
    svg: `
      <ellipse cx="24" cy="42.5" rx="16.5" ry="3" fill="url(#i3d-ground)"/>
      <path d="M5.5 13 C5.5 10.5 7.5 8.5 10 8.5 C15 8.5 20 9.8 24 13 V39.5 C19.5 37 14.5 36 9.5 36 C7.3 36 5.5 34.2 5.5 32 Z" fill="url(#i3d-violet)"/>
      <path d="M42.5 13 C42.5 10.5 40.5 8.5 38 8.5 C33 8.5 28 9.8 24 13 V39.5 C28.5 37 33.5 36 38.5 36 C40.7 36 42.5 34.2 42.5 32 Z" fill="url(#i3d-indigo)"/>
      <path d="M9.5 13 C14 13 18.5 14 21.8 16.5 V33.8 C18.2 32 14 31.4 9.5 31.4 Z" fill="url(#i3d-paper)"/>
      <path d="M38.5 13 C34 13 29.5 14 26.2 16.5 V33.8 C29.8 32 34 31.4 38.5 31.4 Z" fill="url(#i3d-paper)"/>
      ${sp(41, 7.5, 4, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },

  /* ─── 13. MEGAPHONE & SCALE ────────────────────────────────────────────── */
  megaphone: {
    tone: "amber",
    svg: `
      <ellipse cx="22" cy="43" rx="13" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="13" y="25" width="6.5" height="13.5" rx="3.2" transform="rotate(-14 16 32)" fill="url(#i3d-crimson)"/>
      <path d="M9 19 C9 16.8 10.8 15 13 15 H18.5 L34.5 8.5 C36.5 7.7 38.5 9.2 38.5 11.3 V29.7 C38.5 31.8 36.5 33.3 34.5 32.5 L18.5 26 H13 C10.8 26 9 24.2 9 22 Z" transform="translate(0 2.2)" fill="url(#i3d-amber-bevel)"/>
      <path d="M9 17.5 C9 15.3 10.8 13.5 13 13.5 H18.5 L34.5 7 C36.5 6.2 38.5 7.7 38.5 9.8 V28.2 C38.5 30.3 36.5 31.8 34.5 31 L18.5 24.5 H13 C10.8 24.5 9 22.7 9 20.5 Z" fill="url(#i3d-amber)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <ellipse cx="35.8" cy="19" rx="3.8" ry="11.2" fill="url(#i3d-crimson)"/>
      <ellipse cx="22" cy="15.5" rx="9" ry="2.8" transform="rotate(-16 22 15.5)" fill="url(#i3d-gloss)"/>
      <path d="M41.5 13.5 C43.8 16.5 43.8 21.5 41.5 24.5" stroke="url(#i3d-spark-gold)" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      ${sp(43.5, 8.5, 3.8, "url(#i3d-spark-pink)", "i3d-p1")}
      ${dot(7.5, 11, 2.2, "url(#i3d-spark-gold)", "i3d-p2")}
    `,
  },

  scale: {
    tone: "indigo",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="14.5" y="36.5" width="19" height="5" rx="2.5" fill="url(#i3d-indigo-bevel)"/>
      <rect x="14.5" y="34.5" width="19" height="5" rx="2.5" fill="url(#i3d-indigo)"/>
      <rect x="21.8" y="10" width="4.4" height="25.5" rx="2.2" fill="url(#i3d-amber)"/>
      <rect x="9" y="12.5" width="30" height="3.8" rx="1.9" fill="url(#i3d-indigo)"/>
      <circle cx="24" cy="10.5" r="4" fill="url(#i3d-amber)" stroke="#FFFFFF" stroke-width="1"/>
      <path d="M12.5 16 L7 26.5 H18 Z" fill="url(#i3d-sky)" opacity="0.28"/>
      <path d="M6.2 26.2 C6.2 29.8 9 32.5 12.5 32.5 C16 32.5 18.8 29.8 18.8 26.2 Z" fill="url(#i3d-teal)" stroke="url(#i3d-rim)" stroke-width="0.9"/>
      <path d="M35.5 16 L30 26.5 H41 Z" fill="url(#i3d-sky)" opacity="0.28"/>
      <path d="M29.2 26.2 C29.2 29.8 32 32.5 35.5 32.5 C39 32.5 41.8 29.8 41.8 26.2 Z" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="0.9"/>
      ${sp(41.5, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 10, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  /* ─── 14. KONTAK & IDENTITAS (3D Mail, MapPin, Phone, Building, Home) ─── */
  mail: {
    tone: "sky",
    svg: `
      <ellipse cx="24" cy="42.5" rx="16" ry="3" fill="url(#i3d-ground)"/>
      <rect x="6" y="14.5" width="36" height="25.5" rx="6.5" fill="url(#i3d-sky-bevel)"/>
      <rect x="6" y="12" width="36" height="25.5" rx="6.5" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <path d="M7.5 14 L24 27 L40.5 14" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round" fill="url(#i3d-gloss-soft)"/>
      <circle cx="37.5" cy="12.5" r="5" fill="url(#i3d-crimson)" stroke="#FFFFFF" stroke-width="1.4"/>
      <ellipse cx="16" cy="16" rx="7" ry="2.8" transform="rotate(-12 16 16)" fill="url(#i3d-gloss)"/>
      ${sp(42.5, 7, 3.6, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 10, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  "map-pin": {
    tone: "crimson",
    svg: `
      <ellipse cx="24" cy="43.5" rx="11.5" ry="3" fill="url(#i3d-ground)"/>
      <path d="M24 7 C15.2 7 8 14 8 22.8 C8 32.5 21.8 41.8 24 43 C26.2 41.8 40 32.5 40 22.8 C40 14 32.8 7 24 7 Z" transform="translate(0 1.8)" fill="url(#i3d-crimson-bevel)"/>
      <path d="M24 5.5 C15.2 5.5 8 12.6 8 21.3 C8 31 21.8 40.3 24 41.5 C26.2 40.3 40 31 40 21.3 C40 12.6 32.8 5.5 24 5.5 Z" fill="url(#i3d-crimson)" stroke="url(#i3d-rim)" stroke-width="1.1"/>
      <circle cx="24" cy="20.8" r="7.2" fill="url(#i3d-white-gloss)"/>
      <circle cx="24" cy="20.8" r="3.4" fill="url(#i3d-crimson)"/>
      <ellipse cx="17" cy="12" rx="5.5" ry="2.8" transform="rotate(-35 17 12)" fill="url(#i3d-gloss)"/>
      ${sp(40.5, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7.5, 11, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  phone: {
    tone: "emerald",
    svg: `
      <ellipse cx="24" cy="43.5" rx="13" ry="2.8" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-emerald-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-emerald)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="8" ry="4" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <path d="M18.2 15 C16.6 15 15.2 16.3 15.2 18 C15.2 25.6 21.4 31.8 29 31.8 C30.7 31.8 32 30.4 32 28.8 L32 26.8 C32 25.7 31.2 24.8 30.1 24.6 L26.9 24 C25.9 23.8 25 24.3 24.5 25.1 L23.8 26.2 C21.8 25.2 20.1 23.6 19.2 21.6 L20.3 20.9 C21.1 20.4 21.5 19.5 21.3 18.5 L20.7 16.6 C20.4 15.6 19.4 15 18.2 15 Z" fill="url(#i3d-white-gloss)"/>
      ${sp(40.5, 9, 3.9, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7.5, 11, 2, "url(#i3d-spark-mint)", "i3d-p2")}
    `,
  },

  "building-2": {
    tone: "ocean",
    svg: `
      <ellipse cx="24" cy="43.5" rx="15" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="8.5" y="10" width="23" height="31.5" rx="4.5" fill="url(#i3d-ocean-bevel)"/>
      <rect x="8.5" y="8" width="23" height="31.5" rx="4.5" fill="url(#i3d-ocean)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <rect x="27" y="18.5" width="13.5" height="21" rx="3.5" fill="url(#i3d-sky)"/>
      <rect x="13" y="13.5" width="5" height="5" rx="1.4" fill="url(#i3d-white-gloss)"/>
      <rect x="21.5" y="13.5" width="5" height="5" rx="1.4" fill="url(#i3d-white-gloss)"/>
      <rect x="13" y="21.8" width="5" height="5" rx="1.4" fill="url(#i3d-white-gloss)"/>
      <rect x="21.5" y="21.8" width="5" height="5" rx="1.4" fill="url(#i3d-white-gloss)"/>
      <rect x="16.5" y="30.5" width="7" height="9" rx="2" fill="url(#i3d-amber)"/>
      <rect x="31.5" y="23.5" width="4.5" height="4.5" rx="1.2" fill="url(#i3d-white-gloss)"/>
      <rect x="31.5" y="30.5" width="4.5" height="4.5" rx="1.2" fill="url(#i3d-white-gloss)"/>
      ${sp(40.5, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 15, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  home: {
    tone: "ocean",
    svg: `
      <ellipse cx="24" cy="43" rx="14.5" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="11" y="20.5" width="26" height="19.5" rx="4.5" fill="url(#i3d-paper)" stroke="#BAE6FD" stroke-width="1"/>
      <rect x="20" y="27.5" width="8" height="12.5" rx="3" fill="url(#i3d-amber)"/>
      <path d="M5.5 23 L24 7.5 L42.5 23 C43.5 23.8 42.9 25.5 41.5 25.5 H6.5 C5.1 25.5 4.5 23.8 5.5 23 Z" transform="translate(0 1.8)" fill="url(#i3d-crimson-bevel)" opacity="0.55"/>
      <path d="M5.5 21.5 L24 6 L42.5 21.5 C43.5 22.3 42.9 24 41.5 24 H6.5 C5.1 24 4.5 22.3 5.5 21.5 Z" fill="url(#i3d-crimson)" stroke="url(#i3d-rim)" stroke-width="1"/>
      ${sp(41, 8, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 11, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  /* ─── 15. PROFIL, PENDIDIKAN & KARIR ──────────────────────────────────── */
  "graduation-cap": {
    tone: "indigo",
    svg: `
      <ellipse cx="24" cy="42.5" rx="15" ry="2.8" fill="url(#i3d-ground)"/>
      <path d="M12.5 24.5 V32.5 C12.5 36.2 17.6 39.2 24 39.2 C30.4 39.2 35.5 36.2 35.5 32.5 V24.5 Z" fill="url(#i3d-indigo-bevel)"/>
      <path d="M4.5 19.2 L24 10.5 L43.5 19.2 L24 27.8 Z" transform="translate(0 1.8)" fill="url(#i3d-violet-bevel)" opacity="0.55"/>
      <path d="M4.5 18 L24 9.2 L43.5 18 L24 26.8 Z" fill="url(#i3d-indigo)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <ellipse cx="20" cy="14.5" rx="8" ry="2.8" transform="rotate(-22 20 14.5)" fill="url(#i3d-gloss)"/>
      <path d="M39.5 20.5 V32" stroke="url(#i3d-amber)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="39.5" cy="33.2" r="2.8" fill="url(#i3d-amber)"/>
      ${sp(41, 8, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6.5, 11, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  briefcase: {
    tone: "amber",
    svg: `
      <ellipse cx="24" cy="42.5" rx="15.5" ry="2.8" fill="url(#i3d-ground)"/>
      <path d="M17.5 14 V10.5 C17.5 8.8 18.8 7.5 20.5 7.5 H27.5 C29.2 7.5 30.5 8.8 30.5 10.5 V14" stroke="url(#i3d-amber-bevel)" stroke-width="3.8" fill="none"/>
      <rect x="6" y="16" width="36" height="24" rx="6.5" fill="url(#i3d-amber-bevel)"/>
      <rect x="6" y="13.5" width="36" height="24" rx="6.5" fill="url(#i3d-amber)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <path d="M6 22.5 H42" stroke="url(#i3d-amber-bevel)" stroke-width="2" opacity="0.45"/>
      <rect x="19.5" y="19.8" width="9" height="6.2" rx="2.2" fill="url(#i3d-white-gloss)"/>
      <rect x="9.5" y="15.5" width="16" height="3.8" rx="1.9" fill="url(#i3d-gloss)"/>
      ${sp(41.5, 8.5, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },

  users: {
    tone: "sky",
    svg: `
      <ellipse cx="24" cy="43" rx="16" ry="2.8" fill="url(#i3d-ground)"/>
      <circle cx="32.5" cy="18.2" r="6" fill="url(#i3d-violet)"/>
      <path d="M25.5 37.5 C25.5 31.2 28.8 27.5 33 27.5 C37.2 27.5 41.5 31.2 41.5 37.5 C41.5 38.8 40.4 39.8 39 39.8 H27 Z" fill="url(#i3d-violet)"/>
      <circle cx="19" cy="16.2" r="7.5" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <path d="M7.5 37.5 C7.5 30 12.6 25.5 19 25.5 C25.4 25.5 30.5 30 30.5 37.5 C30.5 39 29.3 40.2 27.8 40.2 H10.2 C8.7 40.2 7.5 39 7.5 37.5 Z" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <ellipse cx="16.2" cy="13.2" rx="3.2" ry="1.8" transform="rotate(-28 16.2 13.2)" fill="url(#i3d-gloss)"/>
      ${sp(41, 8.5, 3.9, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 11, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  /* ─── 16. PENCARIAN, INFO, GALERI, GRAFIK, MENU ───────────────────────── */
  search: {
    tone: "violet",
    svg: `
      <path d="M29.5 29.5 L40.5 40.5" stroke="url(#i3d-violet-bevel)" stroke-width="7" stroke-linecap="round" transform="translate(0 1.8)"/>
      <path d="M29.5 29.5 L40.5 40.5" stroke="url(#i3d-violet)" stroke-width="6.4" stroke-linecap="round"/>
      <circle cx="21" cy="22.8" r="14.5" fill="url(#i3d-sky-bevel)"/>
      <circle cx="21" cy="20.5" r="14.5" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <circle cx="21" cy="20.5" r="9.6" fill="url(#i3d-paper)" opacity="0.92"/>
      <path d="M14.8 16.8 A7.5 7.5 0 0 1 22.8 13.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${sp(39.5, 9, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 34, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  info: {
    tone: "sky",
    svg: `
      <ellipse cx="24" cy="43.5" rx="14" ry="3" fill="url(#i3d-ground)"/>
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-sky-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-sky)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <ellipse cx="18.5" cy="13.5" rx="8.2" ry="4" transform="rotate(-24 18.5 13.5)" fill="url(#i3d-gloss)"/>
      <circle cx="24" cy="15.2" r="2.8" fill="url(#i3d-white-gloss)"/>
      <rect x="21.4" y="20.5" width="5.2" height="12.2" rx="2.6" fill="url(#i3d-white-gloss)"/>
      ${sp(41, 8.5, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(7, 11, 2, "url(#i3d-spark-cyan)", "i3d-p2")}
    `,
  },

  images: {
    tone: "violet",
    svg: `
      <ellipse cx="24" cy="42.5" rx="15.5" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="6.5" y="12.5" width="35" height="27.5" rx="7" fill="url(#i3d-violet-bevel)"/>
      <rect x="6.5" y="10" width="35" height="27.5" rx="7" fill="url(#i3d-violet)" stroke="url(#i3d-rim)" stroke-width="1"/>
      <circle cx="16.5" cy="18.5" r="3.8" fill="url(#i3d-amber)"/>
      <path d="M9.5 34.5 L20.5 22 L28.5 30 L33.5 25 L39 34.5 Z" fill="url(#i3d-white-gloss)" opacity="0.92"/>
      <rect x="9.5" y="12" width="16" height="3.8" rx="1.9" fill="url(#i3d-gloss)"/>
      ${sp(41, 7.5, 4, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(6, 9, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  "bar-chart-3": {
    tone: "rainbow",
    svg: `
      <ellipse cx="24" cy="43" rx="16" ry="2.8" fill="url(#i3d-ground)"/>
      <rect x="7" y="23" width="8.5" height="17" rx="4.2" fill="url(#i3d-sky)"/>
      <rect x="19.8" y="14" width="8.5" height="26" rx="4.2" fill="url(#i3d-emerald)"/>
      <rect x="32.5" y="7.5" width="8.5" height="32.5" rx="4.2" fill="url(#i3d-violet)"/>
      <rect x="9.2" y="25" width="2.4" height="8" rx="1.2" fill="url(#i3d-gloss)"/>
      <rect x="22" y="16" width="2.4" height="12" rx="1.2" fill="url(#i3d-gloss)"/>
      <rect x="34.8" y="9.5" width="2.4" height="16" rx="1.2" fill="url(#i3d-gloss)"/>
      ${sp(12, 13, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
      ${dot(43, 12, 2, "url(#i3d-spark-pink)", "i3d-p2")}
    `,
  },

  menu: {
    tone: "sky",
    svg: `
      <rect x="7" y="12.5" width="34" height="6.2" rx="3.1" fill="url(#i3d-sky)"/>
      <rect x="7" y="22.4" width="27" height="6.2" rx="3.1" fill="url(#i3d-teal)"/>
      <rect x="7" y="32.3" width="34" height="6.2" rx="3.1" fill="url(#i3d-violet)"/>
      <rect x="9.5" y="13.8" width="16" height="2" rx="1" fill="url(#i3d-gloss)"/>
      <rect x="9.5" y="23.7" width="12" height="2" rx="1" fill="url(#i3d-gloss)"/>
      <rect x="9.5" y="33.6" width="16" height="2" rx="1" fill="url(#i3d-gloss)"/>
      ${dot(40, 25.5, 3, "url(#i3d-amber)", "i3d-p1")}
    `,
  },

  /* ─── 17. UNUSED EXPORTS (Tetap Lengkap & Konsisten) ──────────────────── */
  compass: {
    tone: "ocean",
    svg: `
      <circle cx="24" cy="25.5" r="17" fill="url(#i3d-ocean-bevel)"/>
      <circle cx="24" cy="22.8" r="17" fill="url(#i3d-ocean)" stroke="url(#i3d-rim)" stroke-width="1.2"/>
      <circle cx="24" cy="22.8" r="11.5" fill="url(#i3d-paper)"/>
      <path d="M29.5 17.2 L25.8 24.6 L18.5 28.4 L22.2 21 Z" fill="url(#i3d-crimson)"/>
      <circle cx="24" cy="22.8" r="2.2" fill="url(#i3d-amber)"/>
      ${sp(41, 8.5, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "file-down": {
    tone: "sky",
    svg: `
      <path d="M16.5 6.5 H29 L37.5 15 V33.5 C37.5 36.8 34.8 39.5 31.5 39.5 H16.5 C13.2 39.5 10.5 36.8 10.5 33.5 V12.5 C10.5 9.2 13.2 6.5 16.5 6.5 Z" fill="url(#i3d-paper)" stroke="#BAE6FD" stroke-width="1"/>
      <path d="M24 18 V31 M18.5 26 L24 31.5 L29.5 26" stroke="url(#i3d-sky)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${sp(40.5, 8.5, 3.8, "url(#i3d-spark-cyan)", "i3d-p1")}
    `,
  },
  "file-search": {
    tone: "violet",
    svg: `
      <path d="M15.5 7.5 H28 L36 15.5 V34 C36 37.2 33.4 39.8 30.2 39.8 H15.5 C12.3 39.8 9.7 37.2 9.7 34 V13.3 C9.7 10.1 12.3 7.5 15.5 7.5 Z" fill="url(#i3d-paper)" stroke="#DDD6FE" stroke-width="1"/>
      <circle cx="31" cy="29" r="7" fill="url(#i3d-violet)" stroke="#FFFFFF" stroke-width="1.6"/>
      <path d="M36 34 L41 39" stroke="url(#i3d-violet)" stroke-width="3.8" stroke-linecap="round"/>
      ${sp(40.5, 8.5, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "message-square-warning": {
    tone: "crimson",
    svg: `
      <path d="M11 8.5 H37 C40.3 8.5 43 11.2 43 14.5 V29.5 C43 32.8 40.3 35.5 37 35.5 H20 L11 41.5 V35.5 C7.7 35.5 5 32.8 5 29.5 V14.5 C5 11.2 7.7 8.5 11 8.5 Z" fill="url(#i3d-crimson)"/>
      <rect x="21.6" y="14.5" width="4.8" height="10" rx="2.4" fill="url(#i3d-white-gloss)"/>
      <circle cx="24" cy="29.5" r="2.6" fill="url(#i3d-white-gloss)"/>
      ${sp(41.5, 8, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  newspaper: {
    tone: "ocean",
    svg: `
      <rect x="7" y="10" width="34" height="29" rx="6" fill="url(#i3d-paper)" stroke="#BAE6FD" stroke-width="1"/>
      <rect x="12" y="15.5" width="11" height="10" rx="2.5" fill="url(#i3d-ocean)"/>
      <rect x="26" y="16" width="10" height="3" rx="1.5" fill="url(#i3d-indigo)"/>
      <rect x="26" y="21.5" width="10" height="3" rx="1.5" fill="url(#i3d-sky)"/>
      <rect x="12" y="29.5" width="24" height="3" rx="1.5" fill="url(#i3d-teal)"/>
      ${sp(41.5, 8, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },

  /* ─── 18. IKON NAVIGASI & AKSI COMPACT (3D Glossy Directional UI) ──────── */
  "arrow-right": {
    tone: "ocean",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M8 24 H37 M26 12 L38 24 L26 36" stroke="url(#i3d-ui-vibrant)" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M9.5 22.4 H35.5 M26.5 13.5 L36.2 23.2" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${sp(41.5, 11, 4, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "arrow-up": {
    tone: "ocean",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M24 39 V10 M12 22 L24 10 L36 22" stroke="url(#i3d-ui-light)" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M22.4 37 V12.5" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${sp(38, 10, 4, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "arrow-up-right": {
    tone: "ocean",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M12 36 L35 13 M17 12 H36 V31" stroke="url(#i3d-ui-vibrant)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M18.5 13.6 H34" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${sp(41, 8, 4.2, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "chevron-down": {
    tone: "sky",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M11 18 L24 31 L37 18" stroke="url(#i3d-ui-light)" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M13 18.2 L23.4 28.6" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${dot(38.5, 13.5, 2.5, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "chevron-right": {
    tone: "sky",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M18 11 L31 24 L18 37" stroke="url(#i3d-ui-vibrant)" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M19.5 12.8 L29.2 22.5" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${dot(35.5, 12, 2.5, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "chevron-left": {
    tone: "sky",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M30 11 L17 24 L30 37" stroke="url(#i3d-ui-light)" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${dot(12.5, 12, 2.5, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "external-link": {
    tone: "ocean",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M22 14 H14 C11.2 14 9 16.2 9 19 V34 C9 36.8 11.2 39 14 39 H29 C31.8 39 34 36.8 34 34 V26" stroke="url(#i3d-ui-vibrant)" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path class="i3d-ui-fill" d="M23 25 L38 10 M27 10 H38 V21" stroke="url(#i3d-amber)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${sp(41, 7.5, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  download: {
    tone: "teal",
    compact: true,
    svg: `
      <path class="i3d-ui-fill" d="M24 9 V29 M14.5 21 L24 30.5 L33.5 21" stroke="url(#i3d-teal)" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path class="i3d-ui-fill" d="M9.5 34.5 V36.5 C9.5 38.7 11.3 40.5 13.5 40.5 H34.5 C36.7 40.5 38.5 38.7 38.5 36.5 V34.5" stroke="url(#i3d-sky)" stroke-width="5.6" stroke-linecap="round" fill="none"/>
      ${sp(39, 10, 3.8, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "zoom-in": {
    tone: "violet",
    compact: true,
    svg: `
      <circle cx="21" cy="21" r="12.5" fill="url(#i3d-sky)" stroke="#FFFFFF" stroke-width="2.4"/>
      <path d="M21 15.5 V26.5 M15.5 21 H26.5" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M30.5 30.5 L40 40" stroke="url(#i3d-violet)" stroke-width="6" stroke-linecap="round"/>
      ${sp(39.5, 9, 3.6, "url(#i3d-spark-gold)", "i3d-p1")}
    `,
  },
  "zoom-out": {
    tone: "violet",
    compact: true,
    svg: `
      <circle cx="21" cy="21" r="12.5" fill="url(#i3d-sky)" stroke="#FFFFFF" stroke-width="2.4"/>
      <path d="M15.5 21 H26.5" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M30.5 30.5 L40 40" stroke="url(#i3d-violet)" stroke-width="6" stroke-linecap="round"/>
    `,
  },
} as const satisfies Record<string, Icon3DEntry>;

export type Icon3DName = keyof typeof ICONS_3D;
