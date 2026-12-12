// Hand-drawn inline SVG art: the Keeper, greenhouse pests, card icons.
// No image files — every creature is vector shapes drawn by this file.
const eye = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#10231f"/>`;
export function keeperArt() {
  return `<svg viewBox="0 0 220 250" role="img" aria-label="The Keeper">
  <ellipse cx="110" cy="238" rx="72" ry="10" fill="#00000044"/>
  <path d="M62 236 L78 128 Q110 108 142 128 L158 236 Q110 248 62 236Z" fill="#14532d"/>
  <path d="M78 128 Q110 108 142 128 L148 190 Q110 204 72 190Z" fill="#1c6b3c"/>
  <path d="M110 118 L110 240" stroke="#d9a441" stroke-width="5"/>
  <circle cx="110" cy="150" r="6" fill="#d9a441"/><circle cx="110" cy="178" r="6" fill="#d9a441"/><circle cx="110" cy="206" r="6" fill="#d9a441"/>
  <path d="M70 140 Q34 168 40 208" stroke="#14532d" stroke-width="17" fill="none" stroke-linecap="round"/>
  <path d="M150 140 Q190 122 196 88" stroke="#14532d" stroke-width="17" fill="none" stroke-linecap="round"/>
  <circle cx="197" cy="84" r="11" fill="#e8b98a"/>
  <path d="M197 84 L214 44 M214 44 l-14 4 M214 44 l3 14" stroke="#c9ccd4" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="110" cy="86" r="36" fill="#e8b98a"/>
  <path d="M72 82 Q76 38 110 36 Q146 38 148 84 Q128 62 110 64 Q90 62 72 82Z" fill="#3a2a18"/>
  <path d="M58 58 Q110 22 162 58 L154 70 Q110 44 66 70Z" fill="#b87333"/>
  <path d="M110 30 q6 -18 24 -20 q-2 16 -18 22Z" fill="#57b368"/>
  ${eye(96, 88, 5)}${eye(124, 88, 5)}
  <path d="M98 106 Q110 113 122 106" stroke="#7a4a28" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="82" cy="100" r="7" fill="#e4572e55"/><circle cx="138" cy="100" r="7" fill="#e4572e55"/>
  <rect x="88" y="196" width="44" height="34" rx="6" fill="#6e4520"/>
  <path d="M94 196 q16 -14 32 0" stroke="#d9a441" stroke-width="5" fill="none"/>
  <circle cx="110" cy="213" r="8" fill="#9be15d"/></svg>`;
}
const CREATURES = {
  aphid: `<ellipse cx="110" cy="238" rx="66" ry="9" fill="#00000044"/>
    <path d="M70 200 l-26 34 M96 212 l-12 26 M140 212 l14 26 M156 196 l28 30" stroke="#2e6b57" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="112" cy="158" rx="62" ry="72" fill="#7fd08c"/>
    <ellipse cx="112" cy="168" rx="46" ry="56" fill="#a8e0ae"/>
    <path d="M66 128 Q112 108 158 128 M62 162 Q112 142 162 162 M70 196 Q112 178 154 196" stroke="#3fa08a" stroke-width="6" fill="none"/>
    <path d="M88 92 Q66 52 40 44 M132 92 Q154 52 182 44" stroke="#2e6b57" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="42" r="9" fill="#f2b63c"/><circle cx="184" cy="42" r="9" fill="#f2b63c"/>
    ${eye(92, 122, 9)}${eye(132, 122, 9)}
    <path d="M98 150 Q112 158 126 150" stroke="#14532d" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  snail: `<ellipse cx="110" cy="238" rx="80" ry="9" fill="#00000044"/>
    <path d="M22 232 Q30 196 84 192 L168 192 Q202 196 200 232 Q110 244 22 232Z" fill="#c9a45c"/>
    <circle cx="96" cy="132" r="74" fill="#b87333"/>
    <circle cx="96" cy="132" r="56" fill="#d98e4a"/><circle cx="96" cy="132" r="38" fill="#b87333"/>
    <circle cx="96" cy="132" r="21" fill="#e8b44a"/><circle cx="96" cy="132" r="9" fill="#6e4520"/>
    <path d="M40 90 Q96 52 152 90" stroke="#3fa08a" stroke-width="10" fill="none"/>
    <path d="M176 196 Q196 150 186 116 M196 200 Q214 164 210 132" stroke="#c9a45c" stroke-width="11" fill="none" stroke-linecap="round"/>
    ${eye(184, 108, 8)}${eye(210, 124, 8)}
    <path d="M168 216 Q184 224 198 214" stroke="#6e4520" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  moth: `<ellipse cx="110" cy="240" rx="58" ry="8" fill="#00000044"/>
    <path d="M104 120 Q20 60 16 130 Q14 196 100 186Z" fill="#cdb4ea"/>
    <path d="M116 120 Q200 60 204 130 Q206 196 120 186Z" fill="#b79ae0"/>
    <circle cx="58" cy="128" r="17" fill="#5b4391"/><circle cx="162" cy="128" r="17" fill="#5b4391"/>
    <circle cx="58" cy="128" r="8" fill="#ffd968"/><circle cx="162" cy="128" r="8" fill="#ffd968"/>
    <ellipse cx="110" cy="162" rx="27" ry="66" fill="#6e5a8e"/>
    <path d="M86 140 Q110 152 134 140 M84 172 Q110 184 136 172 M88 204 Q110 214 132 204" stroke="#cdb4ea" stroke-width="6" fill="none"/>
    <path d="M96 100 Q70 58 44 54 M124 100 Q150 58 176 54" stroke="#5b4391" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${eye(99, 112, 7)}${eye(121, 112, 7)}`,
  beetle: `<ellipse cx="110" cy="240" rx="72" ry="9" fill="#00000044"/>
    <path d="M58 190 l-34 40 M84 210 l-18 28 M140 210 l20 28 M164 188 l34 38" stroke="#14453c" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="110" cy="150" rx="68" ry="82" fill="#2e8b74"/>
    <path d="M110 72 L110 230" stroke="#14453c" stroke-width="7"/>
    <path d="M52 118 Q110 96 168 118 M48 166 Q110 144 172 166" stroke="#57c4a5" stroke-width="7" fill="none"/>
    <circle cx="78" cy="140" r="10" fill="#d9a441"/><circle cx="144" cy="140" r="10" fill="#d9a441"/>
    <circle cx="80" cy="192" r="8" fill="#d9a441"/><circle cx="142" cy="192" r="8" fill="#d9a441"/>
    <path d="M84 76 Q60 34 30 30 M136 76 Q160 34 192 30" stroke="#14453c" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M30 30 l-8 -16 M30 30 l14 -10 M192 30 l8 -16 M192 30 l-14 -10" stroke="#14453c" stroke-width="7" stroke-linecap="round"/>
    ${eye(94, 94, 7)}${eye(126, 94, 7)}`,
  mite: `<ellipse cx="110" cy="236" rx="54" ry="8" fill="#00000044"/>
    <path d="M64 186 l-40 30 M76 208 l-34 26 M150 186 l40 30 M142 208 l34 26" stroke="#8a3b1d" stroke-width="10" stroke-linecap="round"/>
    <circle cx="110" cy="152" r="66" fill="#c95d2e"/>
    <circle cx="86" cy="124" r="13" fill="#e88a4a"/><circle cx="138" cy="142" r="10" fill="#e88a4a"/><circle cx="104" cy="182" r="11" fill="#e88a4a"/>
    <path d="M84 96 l-14 -34 M110 88 l0 -38 M136 96 l14 -34" stroke="#8a3b1d" stroke-width="8" stroke-linecap="round"/>
    ${eye(92, 140, 8)}${eye(128, 140, 8)}
    <path d="M88 176 l10 12 l10 -12 l10 12 l10 -12" stroke="#fff3cf" stroke-width="6" fill="none" stroke-linejoin="round"/>`,
  wasp: `<ellipse cx="110" cy="242" rx="52" ry="8" fill="#00000044"/>
    <ellipse cx="52" cy="92" rx="52" ry="24" fill="#ffffff88" transform="rotate(-28 52 92)"/>
    <ellipse cx="168" cy="92" rx="52" ry="24" fill="#ffffff88" transform="rotate(28 168 92)"/>
    <ellipse cx="110" cy="168" rx="42" ry="70" fill="#f2b63c"/>
    <path d="M72 138 Q110 154 148 138 M70 176 Q110 192 150 176 M80 212 Q110 224 140 212" stroke="#2c1a05" stroke-width="13" fill="none"/>
    <path d="M110 238 l-9 22 l18 0Z" fill="#2c1a05" transform="translate(0 -14)"/>
    <circle cx="110" cy="96" r="34" fill="#2c1a05"/>
    ${eye(97, 92, 8)}${eye(123, 92, 8)}
    <path d="M92 66 Q72 36 48 34 M128 66 Q148 36 172 34" stroke="#2c1a05" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  slug: `<ellipse cx="110" cy="240" rx="86" ry="9" fill="#00000044"/>
    <path d="M16 234 Q24 168 92 158 Q176 148 202 196 Q214 222 200 234 Q108 246 16 234Z" fill="#57b368"/>
    <path d="M30 196 Q110 172 192 198" stroke="#2e6b57" stroke-width="8" fill="none"/>
    <circle cx="70" cy="150" r="17" fill="#2e6b57"/><circle cx="122" cy="140" r="13" fill="#2e6b57"/><circle cx="164" cy="156" r="15" fill="#2e6b57"/>
    <path d="M66 150 q-4 -26 -22 -34 M84 144 q2 -28 -10 -42" stroke="#57b368" stroke-width="7" fill="none"/>
    <path d="M168 168 Q196 132 190 100 M190 178 Q214 150 212 120" stroke="#57b368" stroke-width="11" fill="none" stroke-linecap="round"/>
    ${eye(188, 92, 8)}${eye(212, 112, 8)}
    <path d="M170 206 Q186 214 200 204" stroke="#14532d" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  mantis: `<ellipse cx="110" cy="242" rx="56" ry="8" fill="#00000044"/>
    <path d="M96 190 L66 240 M124 190 L156 240" stroke="#2e6b57" stroke-width="10" stroke-linecap="round"/>
    <path d="M110 96 L92 196 Q110 210 128 196Z" fill="#57b368"/>
    <path d="M96 128 Q44 118 34 74 L58 66 Q66 100 100 108Z" fill="#3fa08a"/>
    <path d="M124 128 Q176 118 186 74 L162 66 Q154 100 120 108Z" fill="#3fa08a"/>
    <path d="M34 74 l-16 -22 M186 74 l16 -22" stroke="#2e6b57" stroke-width="8" stroke-linecap="round"/>
    <path d="M84 92 L110 44 L136 92 Q110 106 84 92Z" fill="#7fd08c"/>
    ${eye(97, 76, 9)}${eye(123, 76, 9)}
    <path d="M94 48 Q76 16 52 12 M126 48 Q144 16 168 12" stroke="#2e6b57" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  orchid: `<ellipse cx="110" cy="242" rx="80" ry="9" fill="#00000044"/>
    <path d="M110 240 Q96 180 104 140 M110 240 Q128 186 118 142" stroke="#2e6b57" stroke-width="13" fill="none"/>
    <path d="M104 196 Q52 190 34 148 Q78 146 102 176Z" fill="#3fa08a"/>
    <path d="M118 206 Q172 202 188 160 Q144 158 120 186Z" fill="#57b368"/>
    <g fill="#c94f7c">
      <ellipse cx="110" cy="42" rx="26" ry="42"/>
      <ellipse cx="52" cy="76" rx="24" ry="40" transform="rotate(-52 52 76)"/>
      <ellipse cx="168" cy="76" rx="24" ry="40" transform="rotate(52 168 76)"/>
      <ellipse cx="62" cy="132" rx="22" ry="36" transform="rotate(-108 62 132)"/>
      <ellipse cx="158" cy="132" rx="22" ry="36" transform="rotate(108 158 132)"/>
    </g>
    <g fill="#e88bb0">
      <ellipse cx="110" cy="52" rx="15" ry="28"/>
      <ellipse cx="64" cy="82" rx="13" ry="26" transform="rotate(-52 64 82)"/>
      <ellipse cx="156" cy="82" rx="13" ry="26" transform="rotate(52 156 82)"/>
    </g>
    <circle cx="110" cy="104" r="38" fill="#7a1f3d"/>
    <path d="M78 96 l9 16 l9 -16 l9 16 l9 -16 l9 16 l9 -16" stroke="#fff3cf" stroke-width="6" fill="none" stroke-linejoin="round"/>
    <path d="M84 126 l8 -13 l8 13 l8 -13 l8 13 l8 -13" stroke="#fff3cf" stroke-width="5" fill="none" stroke-linejoin="round"/>
    ${eye(92, 76, 6)}${eye(128, 76, 6)}`,
};
export function enemyArt(kind) {
  return `<svg viewBox="0 0 220 252" role="img" aria-label="${kind}">${CREATURES[kind] || CREATURES.aphid}</svg>`;
}
const ICONS = {
  shears:'<path d="M14 14 L50 50 M50 14 L14 50" stroke="#fff3cf" stroke-width="6" stroke-linecap="round"/><circle cx="13" cy="51" r="7" fill="none" stroke="#fff3cf" stroke-width="5"/><circle cx="51" cy="51" r="7" fill="none" stroke="#fff3cf" stroke-width="5"/>',
  pane:'<rect x="10" y="8" width="44" height="48" fill="#cdefff88" stroke="#fff3cf" stroke-width="5"/><path d="M32 8 L32 56 M10 32 L54 32 M32 32 L48 14" stroke="#fff3cf" stroke-width="4"/>',
  drop:'<path d="M32 6 Q52 32 52 42 A20 18 0 1 1 12 42 Q12 32 32 6Z" fill="#9fd8ff" stroke="#fff3cf" stroke-width="4"/>',
  thorn:'<path d="M10 54 Q32 30 54 10" stroke="#14532d" stroke-width="7" fill="none"/><path d="M24 42 l-12 -2 l8 10 M38 28 l-12 -2 l8 10" fill="#fff3cf"/>',
  seed:'<ellipse cx="24" cy="38" rx="12" ry="17" fill="#f2b63c" transform="rotate(-24 24 38)"/><ellipse cx="42" cy="30" rx="12" ry="17" fill="#d9a441" transform="rotate(20 42 30)"/><path d="M32 20 Q34 8 46 6 Q44 18 34 22Z" fill="#57b368"/>',
  hook:'<path d="M44 6 L44 36 Q44 54 28 54 Q12 54 14 38" fill="none" stroke="#fff3cf" stroke-width="7" stroke-linecap="round"/><path d="M14 38 l-6 -12 M14 38 l12 -6" stroke="#fff3cf" stroke-width="6" stroke-linecap="round"/>',
  hail:'<path d="M14 8 l8 18 M32 6 l6 20 M50 8 l-4 18" stroke="#cdefff" stroke-width="6" stroke-linecap="round"/><path d="M10 44 l14 10 M28 40 l12 14 M46 40 l8 14" stroke="#fff3cf" stroke-width="6" stroke-linecap="round"/>',
  fang:'<path d="M18 8 Q24 38 32 56 Q40 38 46 8 Q32 18 18 8Z" fill="#d6ffb0" stroke="#14532d" stroke-width="4"/><circle cx="32" cy="52" r="5" fill="#9be15d"/>',
  root:'<path d="M32 6 L32 30 M32 30 Q18 38 12 56 M32 30 Q32 46 26 58 M32 30 Q46 38 52 56" stroke="#6e4520" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M32 16 Q20 4 8 8 Q14 20 30 20 M32 14 Q42 2 54 6 Q50 18 34 18Z" fill="#57b368"/>',
  bloom:'<g fill="#e88bb0"><ellipse cx="32" cy="16" rx="10" ry="15"/><ellipse cx="14" cy="32" rx="10" ry="15" transform="rotate(-70 14 32)"/><ellipse cx="50" cy="32" rx="10" ry="15" transform="rotate(70 50 32)"/><ellipse cx="22" cy="50" rx="9" ry="13" transform="rotate(-140 22 50)"/><ellipse cx="42" cy="50" rx="9" ry="13" transform="rotate(140 42 50)"/></g><circle cx="32" cy="34" r="9" fill="#ffd968"/>',
  trellis:'<path d="M14 58 L14 8 M32 58 L32 8 M50 58 L50 8 M8 22 L56 22 M8 42 L56 42" stroke="#fff3cf" stroke-width="5"/><path d="M14 58 Q30 34 50 22" stroke="#57b368" stroke-width="6" fill="none"/>',
  spore:'<circle cx="24" cy="26" r="11" fill="#d6ffb0"/><circle cx="44" cy="20" r="8" fill="#9be15d"/><circle cx="40" cy="42" r="12" fill="#b6e388"/><circle cx="18" cy="48" r="7" fill="#9be15d"/>',
  shade:'<path d="M8 14 Q32 4 56 14 L50 34 Q32 26 14 34Z" fill="#5b4391" stroke="#fff3cf" stroke-width="4"/><path d="M20 44 h24 M26 54 h12" stroke="#cdb4ea" stroke-width="5" stroke-linecap="round"/>',
  sun:'<circle cx="32" cy="32" r="15" fill="#ffd968" stroke="#fff3cf" stroke-width="4"/><path d="M32 4 v10 M32 50 v10 M4 32 h10 M50 32 h10 M12 12 l7 7 M45 45 l7 7 M52 12 l-7 7 M19 45 l-7 7" stroke="#ffd968" stroke-width="6" stroke-linecap="round"/>',
  heap:'<path d="M6 54 Q20 26 32 26 Q46 26 58 54Z" fill="#6e4520"/><path d="M18 40 q6 -8 12 0 M34 34 q6 -8 12 0" stroke="#57b368" stroke-width="6" fill="none"/>',
  graft:'<path d="M32 58 L32 30" stroke="#6e4520" stroke-width="8"/><path d="M32 32 Q14 28 10 10 Q28 12 32 28 M32 28 Q48 22 54 6 Q38 8 32 24Z" fill="#57b368"/><path d="M22 42 h20" stroke="#d9a441" stroke-width="6"/>',
  barrel:'<path d="M16 14 h32 l-4 44 h-24Z" fill="#8a5a2b" stroke="#fff3cf" stroke-width="4"/><path d="M14 30 h36 M16 46 h32" stroke="#d9a441" stroke-width="5"/><ellipse cx="32" cy="14" rx="16" ry="5" fill="#9fd8ff"/>',
  vine:'<path d="M12 58 Q12 30 32 30 Q52 30 52 12" stroke="#2e6b57" stroke-width="7" fill="none"/><path d="M20 40 q-14 -2 -16 -16 q14 0 16 14 M44 24 q14 -4 14 -18 q-14 2 -14 16Z" fill="#57b368"/>',
};
export function cardIcon(kind) {
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[kind] || ICONS.seed}</svg>`;
}
