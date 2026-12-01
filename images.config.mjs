/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Sources in source-assets/ are already EXIF-oriented and cropped (see docs/ASSET_PROVENANCE.md).
 * Authentic Hyttimotors photos come from www.hyttimotors.com (authorised for this demo).
 * The only stock photo (kelkat-inarijarvi, Manfred Werner, CC BY-SA 3.0, Wikimedia Commons) is credited
 * where it is shown.
 */
const product = (id) => [`tuote-${id}`, { file: `source-assets/original/tuotteet/tuote-${id}.jpg`, widths: [320, 640], quality: 82 }]

const productIds = [
  'c126cab6', '4d26111a', '05c5afff', 'ca66a30b', 'c0d7ca29', '553edf75', 'e60125a6', '1eae656e', 'fce8abfc',
  '7e3e726f', '08e0f981', '339b1b46', '75fe0313', '872066fe', '5222f77d', '5c613bf8', 'd8cec0ea', '40f19526',
  '7e93cede', '846c6fa7', '20bb9f44', '4923f387', '0c8e3805', '4aa04a91', '5af0f9cc', '8500a284', '0567ddf3',
  '48325038', '3cc035f4', 'c358a1d0', '77f4b80c', 'cc89c341', '3058fcdd', '3c044bfa',
]

/** crop = [left, top, width, height] – used only to trim burned-in camera date stamps off the bottom edge. */
const photo = (name, widths, crop) => [name, { file: `source-assets/original/${name}.jpg`, widths, ...(crop && { crop }) }]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Authentic workshop photos from the late 2000s: keep compression gentle. */
  quality: 84,
  images: Object.fromEntries([
    photo('hero-mercury-diagnostiikka', [480, 720, 960, 1280, 1600, 2048]),
    photo('piha-kevathuolto', [480, 800, 1200, 1600]),
    photo('honda-bf75d-luovutus', [480, 800, 1280], [0, 0, 1280, 840]),
    photo('yamaha-f80-diagnostiikka', [480, 800, 1200, 1600]),
    photo('ecm-kayttotunnit', [480, 800, 1200]),
    photo('ecm-tiedot', [480, 800, 1200]),
    photo('ecm-monitori', [480, 800, 1200]),
    photo('ecm-vikahistoria', [480, 800, 1200]),
    photo('honda-bf35-jakohihna', [480, 800, 1200, 1600]),
    photo('mercury-115-ecm-raportti', [480, 800, 1200]),
    photo('yamaha-f40-diagnostiikka', [480, 800, 1280], [0, 0, 1280, 830]),
    photo('iskunvaimennin-huoltolaite', [480, 800, 1200, 1600]),
    photo('rotax-ecu', [260]),
    // Cropped to the band with the snowmobiles (empty snow above and below removed).
    ['kelkat-inarijarvi', { file: 'source-assets/stock/kelkat-inarijarvi.jpg', crop: [0, 560, 3500, 1773], widths: [480, 800, 1200, 1600, 2400] }],
    ...productIds.map(product),
  ]),
}
