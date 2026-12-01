/**
 * Project script: generates the brand files from the single logo source
 * (src/components/brand/logoMarkup.ts):
 *   public/brand/hyttimotors-logo.svg   full-colour logo
 *   public/favicon.svg                  simplified spark-plug mark
 *   public/images/og-hyttimotors.jpg    1200×630 share image (authentic workshop photo + logo)
 *
 * Run: node scripts/brand-assets.mjs   (Node ≥ 24 strips the TypeScript types natively)
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { logoSvg } from '../src/components/brand/logoMarkup.ts'

mkdirSync('public/brand', { recursive: true })
const logo = logoSvg()
writeFileSync('public/brand/hyttimotors-logo.svg', logo)

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
<rect width="32" height="32" rx="6" fill="#BF1400"/>
<rect x="14" y="3" width="4" height="3" rx="1" fill="#fff"/>
<path d="M12.5 6.5h7l.8 1.4v8.1h-8.6V7.9z" fill="#fff"/>
<rect x="10.5" y="16.5" width="11" height="5" rx=".8" fill="#fff"/>
<rect x="12.5" y="22" width="7" height="3.2" fill="#fff"/>
<path d="M16 25.6l1.3 1.6 1.9-.7-.6 1.9 1.6 1.1-2 .3L18 31.5l-1.4-1.6-1.6 1.2.1-2-1.9-.5 1.7-1-1-1.7 1.9.4z" fill="#FFD08A"/>
</svg>`
writeFileSync('public/favicon.svg', favicon)

// Share image: authentic workshop photo on the right, logo on a graphite field on the left.
const W = 1200, H = 630
const photo = await sharp('source-assets/original/hero-mercury-diagnostiikka.jpg').resize(760, H, { fit: 'cover', position: 'centre' }).toBuffer()
const fade = Buffer.from(`<svg width="760" height="${H}"><defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#121212" stop-opacity="1"/><stop offset=".35" stop-color="#121212" stop-opacity=".35"/><stop offset="1" stop-color="#121212" stop-opacity="0"/></linearGradient></defs><rect width="760" height="${H}" fill="url(#f)"/></svg>`)
const logoPng = await sharp(Buffer.from(logo)).resize({ width: 620 }).png().toBuffer()
const caption = Buffer.from(`<svg width="${W}" height="${H}">
<text x="64" y="470" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#ffffff">Perämoottorien ja moottorikelkkojen huolto</text>
<text x="64" y="518" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#c9c9c9">Joensuu · Wahlforssinkatu 1</text>
<rect x="64" y="548" width="72" height="6" fill="#BF1400"/>
</svg>`)
await sharp({ create: { width: W, height: H, channels: 3, background: '#121212' } })
  .composite([
    { input: photo, left: W - 760, top: 0 },
    { input: fade, left: W - 760, top: 0 },
    { input: logoPng, left: 40, top: 150 },
    { input: caption, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/images/og-hyttimotors.jpg')

console.log('Brand assets written: public/brand/hyttimotors-logo.svg, public/favicon.svg, public/images/og-hyttimotors.jpg')
