/**
 * Single source of the Hyttimotors logo geometry, redrawn as SVG from the original banner on
 * www.hyttimotors.com: a red bow-tie ribbon (#BF1400), white extended lettering "HYTT · MOTORS"
 * and a spark plug standing in for the "I", with a red spark at its tip.
 *
 * Pure string data (no React) so both the <Logo> component and scripts/brand-assets.mjs (static
 * SVG, favicon, share image) use exactly the same artwork. ViewBox: 0 0 875 245.
 */
import { WORD_LEFT, WORD_RIGHT } from './logoPaths.ts'

export const LOGO_RED = '#BF1400'
export const LOGO_VIEWBOX = '0 0 875 245'

const ribs = [34, 45, 56, 67, 78].map((y) => `<rect x="345" y="${y}" width="36" height="4" rx="1" fill="#151515" opacity=".85"/>`).join('')
const threads = [156, 163, 170, 177, 184, 191].map((y) => `<path d="M344 ${y + 3} L382 ${y}" stroke="#3a3a3a" stroke-width="2.2" opacity=".7"/>`).join('')

/** Inner SVG markup. `p` prefixes gradient ids so several logos can share a page. */
export function logoInner(p: string): string {
  return [
    '<defs>',
    `<linearGradient id="${p}ins" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3a3a3a"/><stop offset=".3" stop-color="#c4c4c4"/><stop offset=".6" stop-color="#6e6e6e"/><stop offset="1" stop-color="#262626"/></linearGradient>`,
    `<linearGradient id="${p}hex" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#0c0c0c"/><stop offset=".28" stop-color="#5c5c5c"/><stop offset=".5" stop-color="#1d1d1d"/><stop offset=".78" stop-color="#3d3d3d"/><stop offset="1" stop-color="#090909"/></linearGradient>`,
    `<linearGradient id="${p}thr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#555"/><stop offset=".35" stop-color="#d2d2d2"/><stop offset=".7" stop-color="#8a8a8a"/><stop offset="1" stop-color="#4a4a4a"/></linearGradient>`,
    `<radialGradient id="${p}glow"><stop offset="0" stop-color="#ffd08a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff5a1f" stop-opacity=".55"/><stop offset="1" stop-color="#bf1400" stop-opacity="0"/></radialGradient>`,
    '</defs>',
    // Ribbon: two flared wings meeting behind the plug.
    `<path class="logo-wing logo-wing-l" fill="${LOGO_RED}" d="M10 25 L364 73 L364 167 L10 215 Z"/>`,
    `<path class="logo-wing logo-wing-r" fill="${LOGO_RED}" d="M362 73 L865 25 L865 215 L362 167 Z"/>`,
    `<path class="logo-word logo-word-l" fill="#fff" d="${WORD_LEFT}"/>`,
    `<path class="logo-word logo-word-r" fill="#fff" d="${WORD_RIGHT}"/>`,
    // Ignition glow (only visible during the intro) and the spark, behind the plug tip.
    `<circle class="logo-glow" cx="363" cy="220" r="70" fill="url(#${p}glow)" opacity="0"/>`,
    `<path class="logo-spark" fill="${LOGO_RED}" d="M363 197 L371.1 209 L386 200 L383.3 213 L404.9 212 L388.7 221 L406.2 231 L384.6 230 L388.7 243 L372.5 234 L364.4 245 L355.9 234 L338.7 242 L342.8 229 L321.2 230 L338.7 221 L322.5 211 L344.1 213 L340 200 L354.9 209 Z"/>`,
    // Spark plug.
    '<g class="logo-plug">',
    '<rect x="354" y="5" width="18" height="11" rx="3" fill="#262626"/>',
    '<rect x="358" y="15" width="10" height="8" fill="#505050"/>',
    `<path d="M350 23 H376 L381 31 V92 H345 V31 Z" fill="url(#${p}ins)"/>`,
    ribs,
    '<path d="M341 92 H385 L389 100 H337 Z" fill="#3b3b3b"/>',
    `<rect x="334" y="100" width="58" height="46" rx="2" fill="url(#${p}hex)"/>`,
    '<rect x="348" y="101" width="2" height="44" fill="#7a7a7a" opacity=".45"/>',
    '<rect x="376" y="101" width="2" height="44" fill="#7a7a7a" opacity=".45"/>',
    '<rect x="337" y="146" width="52" height="6" rx="1.5" fill="#8c8c8c"/>',
    `<rect x="344" y="152" width="38" height="44" fill="url(#${p}thr)"/>`,
    threads,
    '<rect x="356" y="196" width="14" height="7" rx="1" fill="#dcdcdc"/>',
    '<rect x="360.5" y="203" width="5" height="7" fill="#9a9a9a"/>',
    '<path d="M375 196 H381 V217 H358 V212 H375 Z" fill="#7d7d7d"/>',
    '</g>',
  ].join('')
}

/** Complete standalone SVG document (brand files, favicon source, share image). */
export function logoSvg(title = 'Hyttimotors'): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" role="img" aria-label="${title}"><title>${title}</title>${logoInner('hm-')}</svg>`
}
