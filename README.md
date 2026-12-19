# RISE — Research | Consulting | Management

Bilingual (English / తెలుగు) public engagement, research, and political survey website for **RISE** across Andhra Pradesh (North Andhra, Coastal Andhra, and Rayalaseema).

## Features
- **Design System**: RISE brand identity (`#E85404`, `#EE3A21`, `#F78F20`, `#FDF8F6`, `#242423`, `#F7F1EA`) with official vector logo and custom SVG Andhra Pradesh regional map.
- **Bilingual Support**: Live English (`EN`) and Telugu (`తెలుగు`) switching persisted in `localStorage` with `Plus Jakarta Sans` and `Noto Sans Telugu`.
- **Accessibility Toolbar**: Header text-size controls (`A−` / `A` / `A+`, `90%–120%`) and High Contrast toggle.
- **Home Page Modules**:
  - Diagonal-split Hero carousel led by Dr. Praveen Pullata's high-resolution cutout portrait and Andhra Pradesh field slides.
  - Continuous `• Latest` announcement ticker (pauses on hover).
  - `Latest from RISE` with `Latest` / `Most viewed` tabs and article detail modal.
  - `Research & publications` banner linking to the searchable catalog and **RISE Survey 2026: Top 10 Performing MLAs** table.
  - `Media Coverage` press clippings grid with interactive `ClippingModal` viewer and direct source links.
  - Compact Leadership strip (`Dr. Praveen Pullata`), `Newsroom`, `Photo gallery` lightbox, interactive `Where we work` AP map + district update cards, and `Be part of the mission` / `Get updates` banner.
- **Pages**: `/`, `/about` (`#leadership`, `#records`), `/work`, `/research`, `/newsroom`, `/media`, `/regions`, `/get-involved`, `/contact` (`#notify`), `/faq`, `/privacy`, `/terms`, `/accessibility`.

## Local Development
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

> On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd run dev` and `npm.cmd run build`.
