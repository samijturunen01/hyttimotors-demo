# Asset provenance – Hyttimotors

Publication rights: the Hades Design Master Prompt §8 records the authorisation to use and publish
Hyttimotors' original logo, branding and company photographs in this demo. Third-party material is
used only under a verified licence.

Originals: `source-assets/original/` (company material, committed) and `source-assets/stock/`
(third-party, git-ignored). Web versions: `npm run images` → `public/images/` (WebP + JPEG fallback,
sizes in `images.config.mjs`). Brand files: `node scripts/brand-assets.mjs`.

## Brand

| Local file | Source | Description / use | Rights |
|---|---|---|---|
| `src/components/brand/logoPaths.ts`, `logoMarkup.ts` | Logo banner `images/banneri.jpg` on https://www.hyttimotors.com/ | Vector recreation of the authentic logo: red bow-tie ribbon (#BF1400), white extended "HYTT · MOTORS" lettering, spark plug with spark. Lettering redrawn from Archivo (SIL OFL) outlines fitted to the original letter boxes. Used in the header, hero intro and footer | Authorised company logo (recreation for sharpness; compare with the original before production) |
| `public/brand/hyttimotors-logo.svg` | Generated from the above | Standalone full-colour logo | As above |
| `public/favicon.svg` | Generated | Simplified spark-plug mark | As above |
| `public/images/og-hyttimotors.jpg` | Generated from `hero-mercury-diagnostiikka.jpg` + logo | 1200 × 630 share image | Company photo + logo |

## Company photographs (www.hyttimotors.com, Huolto page gallery `gal/`)

All from https://www.hyttimotors.com/index.php?page=4 unless noted. Authorised (Master Prompt §8).
Original captions are kept; alt texts describe what is visible.

| Local name | Original caption / content | Used on |
|---|---|---|
| `hero-mercury-diagnostiikka` | Mercury four-stroke ECM data check; laptop diagnostics, snowmobiles in the background | Home hero, company gallery, share image |
| `yamaha-f80-diagnostiikka` | Yamaha F80BET ECM check during seasonal service | Outboards page, gallery |
| `ecm-tiedot` | Yamaha F80BET ECM data and history (screen) | Company gallery |
| `ecm-kayttotunnit` | ECM operating hours by rpm range (screen); data source of the home page chart | Home diagnostics section, gallery |
| `ecm-monitori` | Sensor values as a graphical monitor (screen) | Outboards page, gallery |
| `ecm-vikahistoria` | Diagnosis Record – fault history (screen) | Outboards page, gallery |
| `mercury-115-ecm-raportti` | Mercury 115 EFI ECM final report, printed | Outboards page, gallery |
| `yamaha-f40-diagnostiikka` | "Uuden polven" Yamaha F40FET in service and diagnostics. Camera date stamp trimmed off (pipeline crop) | Services page header, outboards page, gallery |
| `honda-bf35-jakohihna` | Honda BF35 BLAG (1993) timing-belt replacement | Outboards page, gallery |
| `honda-bf75d-luovutus` | Installed and pre-delivery-serviced Honda BF75D in front of the workshop. Camera date stamp trimmed off | Home heritage section, outboards page, gallery |
| `piha-kevathuolto` | Equipment in spring service, 30.4.2008, workshop yard | Home seasons panel, outboards and company page headers, gallery |
| `iskunvaimennin-huoltolaite` | Shock-absorber service station | Shock-absorber page, gallery |
| `rotax-ecu` | Rotax E-TEC ECU (small image from the ECU key-programming offer, www.hyttimotors.com) | ECU page, service lists |

The photos date from the late 2000s and are modest in resolution. They are authentic and show real
work, which is why they were chosen over stock photography.

## Product photographs (items for sale)

`source-assets/original/tuotteet/tuote-<id>.jpg` – 34 photos from the Tarjoukset and Myytävät pages
(https://www.hyttimotors.com/index.php?page=6 and `?page=7&cat=…`), each tied to its own listing in
`src/data/listings.ts`. Authorised company material. Some are the manufacturer's or supplier's
product photos as published by Hyttimotors. They are shown only as images of the item for sale,
never as completed work.

## Third-party (illustrative) photography

| Local name | Source | Licence | Credit shown | Used on |
|---|---|---|---|---|
| `kelkat-inarijarvi` | https://commons.wikimedia.org/wiki/File:Inari,_Suomi_-_Finland_2013-03-10_Inarij%C3%A4rvi_snowmobile_e.jpg – Manfred Werner (Tsui), own work, 10.3.2013 | CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/) | "Kuvituskuva: Manfred Werner, CC BY-SA 3.0" on the home panel; with links to the file and licence on the snowmobile page | Home seasons panel "Lumelle", snowmobile page header |

Two snowmobiles on frozen Lake Inari. Cropped to the band with the sleds (pipeline crop, no other
edits). Marked as an illustrative photo ("Kuvituskuva") wherever it appears, so it is not mistaken for
the company's own work. Replacement candidates: `docs/IMAGE_REPLACEMENT_LIST.md`.

### Removed

- `lumi-jarvi` (session 1: "Tony Webster, CC BY 2.0"). In session 2 the only matching original found
  (Flickr, "Bear Head Lake State Park – Ely, Minnesota in Winter") was marked **All rights reserved**,
  and no CC-licensed copy could be found, so the licence could not be verified. The photo was
  removed from the site and from the Git history before any publication.

## Fonts and icons

- Archivo (variable, wdth axis) and IBM Plex Mono – SIL Open Font License, via `@fontsource`.
- Lucide icons – ISC licence.
