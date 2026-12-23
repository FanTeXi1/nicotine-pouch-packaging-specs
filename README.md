# Nicotine Pouch Packaging, Carton & Strength-Labeling Benchmark Dataset

[![Validate Dataset](https://github.com/FanTeXi1/nicotine-pouch-packaging-specs/actions/workflows/validate.yml/badge.svg)](https://github.com/FanTeXi1/nicotine-pouch-packaging-specs/actions/workflows/validate.yml)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data_License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code_License-MIT-blue.svg)](LICENSE-CODE)
[![Schema: JSON 2020-12](https://img.shields.io/badge/Schema-JSON_2020--12-green.svg)](schemas/packaging-spec.schema.json)
[![HS Code: 2404.91](https://img.shields.io/badge/WCO_HS-2404.91-informational.svg)](https://www.wcotradetools.org/)

An open, unpriced, machine-readable reference dataset documenting SKU-level packaging counts, master carton gross-weight estimates, flavor taxonomies, and listed nicotine strength metadata across **131 oral nicotine pouch SKUs** spanning **5 global brands** (`ZYN`, `VELO`, `White Fox`, `PABLO`, `KILLA`).

- **Live Upstream JSON Feed:** [`https://pouchdesk.com/catalog.json`](https://pouchdesk.com/catalog.json)
- **Dataset Landing Page (Schema.org `Dataset`):** [`https://fantexi1.github.io/nicotine-pouch-packaging-specs/`](https://fantexi1.github.io/nicotine-pouch-packaging-specs/)
- **Interactive B2B Calculators (Strength, Carton Freight, Compliance):** [`https://pouchdesk.com/tools`](https://pouchdesk.com/tools)
- **Data Verification & Audit Methodology:** [`https://pouchdesk.com/methodology`](https://pouchdesk.com/methodology)
- **Packaging & Carton Documentation:** [`https://pouchdesk.com/guide/packaging`](https://pouchdesk.com/guide/packaging)
- **Technical Reference Library (`en`, `es`, `de`, `sv`, `pl`):** [`https://pouchdesk.com/guides`](https://pouchdesk.com/guides)

> **Adult-Only & Non-Medical Notice:** This dataset documents B2B packaging, logistics, and labeling metadata for nicotine-containing oral products (WCO HS subheading `2404.91`). Nicotine is an addictive chemical. This repository makes no health, safety, or cessation claims and contains no unit pricing. Regulatory eligibility varies strictly by jurisdiction; verify local laws before importing or distributing any listed SKU.

---

## Why This Dataset Exists

Cross-border logistics teams, customs brokers, retail buyers, and packaging compliance analysts routinely encounter four data-quality hazards in oral nicotine catalogs:

1. **Strength-Basis Ambiguity (`mg/g` vs `mg/pouch`):** European and international cans frequently print concentration (`mg/g`) whereas US cans print absolute dose (`mg/pouch`). Without knowing pouch weight, guessing the dose introduces dangerous errors (`mg/pouch = mg/g × pouch_weight_g`). See the [mg/g vs mg/pouch Conversion Guide](https://pouchdesk.com/guides/nicotine-strength-mg-per-gram-vs-pouch).
2. **Same-Name Edition Collisions:** Identical brand + flavor names map to distinct strengths, formats, and carton configurations (e.g., `ZYN Cool Mint` appears as `US04` 6 mg / 540 ctn, `EU06` Mini 3 mg, and `EU22` New Feel 11 mg; `VELO Peppermint Storm` appears as `VL15` 10.9 mg and `VL31` 14 mg).
3. **Divergent Master Carton Specs:** Standard wholesale master cartons vary from `240` cans (`VELO`, ~7.2 kg) to `500` cans (`White Fox`, `PABLO`, `KILLA`, ~15.0 kg) to `540` cans (`US ZYN`, ~16.2 kg) using a 30 g/can gross weight estimation baseline. See the [Carton Weights & Air Freight Guide](https://pouchdesk.com/guides/carton-weights-pallet-freight-calculator-guide).
4. **Silent Imputation:** Many scraped catalogs guess missing strengths or pack counts from product thumbnails. This dataset strictly preserves unverified fields as `null` and flags artwork mismatches (`verifyArt: true`).

---

## Dataset Coverage Summary (`v1.0.0` — 131 SKUs)

| Brand | SKUs | Editions / Sub-Lines | Listed Strength Range | Cans / Pack | Cans / Carton | Est. Carton Gross Weight (`30 g/can`) | Explicit Pending / Flagged Records |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **ZYN (US)** | 10 | US (`US02–US11`) | `6 mg` | 5 | 540 | `16.2 kg` | 10 `production` (made-to-order) |
| **ZYN (EU)** | 58 | Mini, Classic, New Feel, Series 12, Series 20 (`EU02–EU59`) | `3–16.5 mg` | `null` | `null` | `null` | 58 pack/ctn pending; `EU35` `verifyArt` |
| **VELO** | 32 | Standard, White (`VL05`), Black (`VL10`) (`VL02–VL33`) | `6–17 mg` + 10 `null` | 10 (`VL29`: `null`) | 240 (`VL29`: `null`) | `7.2 kg` | 10 mg pending (`VL02–VL11`); `VL29` pack/ctn pending; 5 `verifyArt` |
| **PABLO** | 14 | Standard (`PB02–PB15`) | `50 mg` (basis unstated) | 10 | 500 | `15.0 kg` | `PB04` `verifyArt` |
| **KILLA** | 12 | Standard (`KL02–KL13`) | `null` (all 12 pending) | 10 | 500 | `15.0 kg` | 12 mg pending |
| **White Fox** | 5 | Standard (`WF02–WF06`) | `12, 16, 22.5 mg` | 10 | 500 | `15.0 kg` | `WF05` `verifyArt` |
| **Total** | **131** | **5 Brands · 5 Flavor Families** | **109 listed · 22 `null`** | **72 confirmed · 59 `null`** | **72 confirmed · 59 `null`** | **50-can mixed trial `~1.5 kg`** | **8 `verifyArt` · 10 `production`** |

*Flavor family distribution across 131 SKUs:* `fruit` (45), `mint` (37), `other` (22), `citrus` (14), `ice` (13).

---

## Files & Data Dictionary

| File | Format | Description |
| :--- | :--- | :--- |
| `data/packaging-specs.json` | JSON | Complete 131-SKU dataset synced from `https://pouchdesk.com/catalog.json` |
| `data/packaging-specs.csv` | CSV (UTF-8) | Flat tabular export of all 131 SKUs for Python/R/Excel/SQL analysis |
| `data/carton-matrix.csv` | CSV (UTF-8) | Brand-level sleeve, carton, and estimated gross weight summary table |
| `data/strength-conversion-reference.csv` | CSV (UTF-8) | Reference matrix converting `mg/g` × pouch weight (`0.35 g` to `0.80 g`) to `mg/pouch` |
| `schemas/packaging-spec.schema.json` | JSON Schema | Draft 2020-12 strict schema enforcing types, nullability, and zero pricing fields |
| `datapackage.json` | Frictionless v2 | Machine-readable metadata manifest for automated data-portal ingestion |

### Field Definitions (`packaging-specs.json` / `.csv`)

| Field | Type | Nullable | Description |
| :--- | :--- | :---: | :--- |
| `sku` | `string` | No | Unique catalog identifier disambiguating edition and strength (e.g., `US04`, `EU06`, `VL15`) |
| `brand` | `string` | No | Brand name (`ZYN`, `VELO`, `White Fox`, `PABLO`, `KILLA`) |
| `edition` | `string` | Yes | Regional edition code (`"US"`, `"EU"`, or `null` for non-ZYN global lines) |
| `name` | `string` | No | Authentic English tin flavor/variant name preserved across all 5 storefront locales |
| `line` | `string` | Yes | Sub-line label (`Mini`, `Classic`, `New Feel`, `Series 12`, `Series 20`, `White`, `Black`, or `""`) |
| `listedMg` | `number` | Yes | Raw numeric mg value as listed on supplier sheets (`null` when unconfirmed; do not assume `mg/pouch` vs `mg/g`) |
| `flavorFamily` | `string` | No | Standardized flavor bucket (`mint`, `fruit`, `citrus`, `ice`, `other`) |
| `cansPerPack` | `integer` | Yes | Cans per retail sleeve/roll (`5` or `10`, or `null` when pending confirmation) |
| `cansPerCarton` | `integer` | Yes | Cans per master shipping carton (`240`, `500`, `540`, or `null` when pending confirmation) |
| `estimatedCartonKg` | `number` | Yes | Estimated carton gross weight in kg (`cansPerCarton * 0.03`, or `null` when `cansPerCarton` is `null`) |
| `supplyStatus` | `string` | No | Catalog stock indicator (`production_required` or `availability_on_request`) |
| `verifyArt` | `boolean` | No | `true` when packaging artwork requires live pre-shipment confirmation (`8` SKUs; mapped from upstream `verifyPackagingPhoto` in `pouchdesk.com/catalog.json`) |
| `url` | `string` | No | Canonical English technical specification URL on `https://pouchdesk.com/products/<slug>` *(upstream `catalog.json` also exposes `mgBasis` and `urls: { en, es, de, sv, pl }`)* |

---

## Quick Start

### Python (`pandas`)
```python
import pandas as pd

df = pd.read_csv("data/packaging-specs.csv")
# Disambiguate shared-name variants across editions
print(df[df["name"].isin(["Cool Mint", "Peppermint Storm"])][
    ["sku", "brand", "edition", "line", "listedMg", "cansPerCarton", "estimatedCartonKg"]
])
```

### Node.js (Sync & Validate Against Live Upstream)
```bash
node scripts/sync-from-catalog.mjs
node scripts/validate.mjs
```

---

## Related Tools, Regional Compliance & Technical Guides (`en`, `es`, `de`, `sv`, `pl`)

- [Interactive Strength (`mg/g ↔ mg/pouch`), Free-Base pH & EU CLP Calculator](https://pouchdesk.com/tools/strength-converter)
- [Interactive Master Carton & Air-Freight Volumetric Weight Calculator](https://pouchdesk.com/tools/carton-freight-calculator)
- [2026 Jurisdiction Compliance Matrix & Eligible SKU Checker](https://pouchdesk.com/tools/compliance-checker)
- [mg/g vs mg/pouch Strength Conversion & Absorption](https://pouchdesk.com/guides/nicotine-strength-mg-per-gram-vs-pouch)
- [Master Carton Weights & International Air Freight Guide](https://pouchdesk.com/guides/carton-weights-pallet-freight-calculator-guide)
- [US ZYN vs European ZYN Editions & SKU Comparison](https://pouchdesk.com/guides/zyn-us-vs-eu-editions-sku-comparison)
- [B2B Packaging & Batch Code Verification Checklist](https://pouchdesk.com/guides/how-to-verify-authentic-packaging-batch-codes-b2b)
- [Global Nicotine Pouch Regulations by Country (2026)](https://pouchdesk.com/guides/global-nicotine-pouch-regulations-by-country)
- [Regional B2B Trade Guides: UK](https://pouchdesk.com/markets/uk) · [Sweden](https://pouchdesk.com/markets/sweden) · [Poland](https://pouchdesk.com/markets/poland) · [Switzerland](https://pouchdesk.com/markets/switzerland) · [CEE & Nordics](https://pouchdesk.com/markets/cee-nordics)

## Citation

If you use this dataset in trade analysis, regulatory benchmarking, or supply-chain software, please cite `CITATION.cff` or:

> PouchDesk Technical Catalog Maintainers (2026). *Nicotine Pouch Packaging, Carton & Strength-Labeling Benchmark Dataset (v1.0.0)*. Upstream source: `https://pouchdesk.com/catalog.json`. License: CC-BY-4.0.

## License

- **Data files (`data/*.json`, `data/*.csv`):** Creative Commons Attribution 4.0 International (`CC-BY-4.0`).
- **Scripts & schemas (`scripts/*`, `schemas/*`):** MIT License.
