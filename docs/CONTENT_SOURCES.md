# Content sources – Hyttimotors

Verified facts used on the website, where they come from, and what the owner must confirm before
production. Research: 2026-12-01 (sessions 1–2). The original website is the primary source.

## Original website

| Page | URL |
|---|---|
| Etusivu | https://www.hyttimotors.com/index.php |
| Merkit | https://www.hyttimotors.com/index.php?page=3 |
| Huolto (photos of equipment and methods) | https://www.hyttimotors.com/index.php?page=4 |
| Ota yhteyttä (form, map image) | https://www.hyttimotors.com/index.php?page=5 |
| Tarjoukset | https://www.hyttimotors.com/index.php?page=6 |
| Myytävät (categories kelkat, veneet, peramoottorit, muut) | https://www.hyttimotors.com/index.php?page=7 |

## Verified company facts

| Fact | Value on the website | Source |
|---|---|---|
| Legal name | Hyttimotors Ky (kommandiittiyhtiö) | PRH / YTJ open data |
| Business ID | 0910927-2 | PRH / YTJ open data |
| Entered in the Trade Register | 25.11.1992 (shown as "vuodesta 1992") | PRH / YTJ open data |
| Domicile | Joensuu | PRH / YTJ open data |
| Address (workshop, customer-facing) | Wahlforssinkatu 1, 80100 Joensuu | www.hyttimotors.com (Etusivu, Ota yhteyttä) and PRH |
| Phone | 050 441 2093 (original: "050-4412093") | www.hyttimotors.com |
| Email | huolto@hyttimotors.com | www.hyttimotors.com |
| Opening hours | ma–pe 8–16 (original: "Avoinna: ma-pe 8-16") | www.hyttimotors.com |
| Sector | Outboard motor and snowmobile service workshop, parts sales | www.hyttimotors.com |

## Services and prices (published on the original website)

| Service | What the site says | Source |
|---|---|---|
| Outboard servicing | Seasonal servicing, ECM data checks (Yamaha F80BET, Mercury four-stroke), timing-belt replacement (Honda BF35 BLAG 1993), installation and pre-delivery service (Honda BF75D) | Huolto page photo captions |
| Snowmobile service and repair | Service and repairs; long BRP lineage | Etusivu ("Huollamme ammattitaidolla perämoottorit ja moottorikelkat"), Tarjoukset |
| Shock absorbers | "Huollot, säädöt ja korjaukset alkaen 50.00€/kpl" → **alkaen 50 € / kpl** | Huolto / Tarjoukset |
| Rotax 600/800 E-TEC ECU key programming | "Ohjelmointi 80.00€ + mallikohtaisen avaimen hinta + tarvittavat lähetyskulut" for a detached ECU → **80 € + avain + lähetyskulut** | Tarjoukset |
| Parts | Honda and Suzuki outboard parts and accessories, Yamaha genuine parts (also snowmobiles and ATVs), BRP parts from stock, Iron Baltic ATV accessories | Merkit, Tarjoukset |

## Brands and relationships

| Claim used | Source | Status |
|---|---|---|
| Suzuki Marine dealer | Suzuki logo in the site header; Suzuki Marine dealer list (suzuki.fi), checked in session 1 | **Confirm** with the owner |
| Honda outboards: warranty service, parts, accessories | Honda logo in the header, Merkit page | **Confirm** warranty-service status |
| Yamaha genuine parts, also for snowmobiles and ATVs | Merkit page | Verified on the site |
| Nordtrack → Bombardier → BRP dealer 1987–2022 | Tarjoukset: "1987-2022 Nordtrack, Bombardier ja BRP.n aika meidän osalta loppu" | Verified on the site |
| BRP parts in stock, some no longer supplied via BRP | Tarjoukset: "Ei toimiteta enää BRP.n kautta" | Verified on the site |
| Iron Baltic ATV accessories (push plates, corner plates, winch straps) | Tarjoukset / Myytävät | Verified on the site |

## Items for sale

`src/data/listings.ts`: 34 items transcribed from Tarjoukset and Myytävät on 1.12.2026. Prices, part
numbers, stock notes and dates are exactly as published; wording is tidied and unverifiable supplier
marketing claims are left out. **Availability must be confirmed by the owner before production** –
several offers carry dates such as "2023/11", and the stock value is stated "04/2022".

## Decisions and inconsistencies on the original website

- The Merkit page still shows Lynx, Ski-Doo and Can-Am logos as links, while Tarjoukset says the
  BRP dealership ended in 2022. The new site presents BRP as **dealer 1987–2022 + parts stock**.
- The original meta description says "Pienkonehuolto/korjaamo", and the meta keywords mention chainsaws
  ("moottorisaha"). No chainsaw or small-engine service is described anywhere on the site, so the new
  site does not mention it. **Ask the owner** whether small-engine work should be listed.
- Prices on the original use both "209,00€" and "150.00€"; the new site uses Finnish formatting.

## Not available / not used

- **Google reviews:** no review integration and no rating shown. The Google Business Profile was not
  verified in these sessions, so no reviews or ratings appear on the site (Master Prompt §6). Production:
  add an approved review integration or a link to the official Google reviews after verification.
- **Social media:** no official profiles found on the original website, so `sameAs` is empty.
- **Team / staff names:** not published, so none are shown.
- **Response times, guarantees, service areas beyond Joensuu:** not published, so none are promised.
  The ECU key programming is offered by post ("postitse koko Suomesta" follows from the mail-in service).

## Requires owner confirmation before production

1. Suzuki Marine dealership and Honda warranty-service status (current).
2. Items for sale: current availability and prices.
3. Whether small-engine / chainsaw service should be mentioned.
4. Opening hours (including seasonal or holiday exceptions).
5. Whether the email address should be shown publicly (it is published on the current site).
6. Google Business Profile link and review use.
