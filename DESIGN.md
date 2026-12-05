# Design System — Precision Instrument Telemetry Deck

## Visual World

**Precision Instrument Telemetry Deck** — terinspirasi dari instrumen telemetri industri dan papan inspeksi sistem. Antarmuka menempatkan artefak produksi nyata (5 sistem live) langsung di viewport pertama melalui *Live System Inspector*.

## Color Tokens

| Token | Hex / Value | Role |
|---|---|---|
| `--pf-bg` | `#0B0F17` | Matte charcoal-slate background |
| `--pf-surface` | `#111622` | Brushed titanium card & panel surface |
| `--pf-surface-elevated` | `#161D2D` | Active tab / hover surface |
| `--pf-border` | `#1E293B` | 1px hairline structural dividers & frames |
| `--pf-primary` | `#3B82F6` | Electric cobalt primary CTA & active focus |
| `--pf-signal` | `#10B981` | Signal emerald for live production & QA status |
| `--pf-fg` | `#F1F5F9` | High-contrast primary foreground ink |
| `--pf-muted` | `#94A3B8` | Secondary metadata & labels |

## Typography

- **Display & Body**: `Barlow` (`400`, `500`, `600`, `700`, `800`), tight heading tracking (`-0.025em`).
- **Tabular / Technical**: `JetBrains Mono` (`tabular-nums`) — khusus untuk nomor plat (`PLATE 01`–`05`), status sistem, versi (`v1.1.0`), dan metrik latensi.

## Structural Rules

- **Zero gradient text**: Penekanan tipografi hanya melalui ukuran, ketebalan (*weight*), dan kontras warna.
- **Zero eyebrow kickers**: Heading langsung berdiri sendiri tanpa label pill di atasnya.
- **Hairline framing**: Pemisahan antar bagian dan kartu menggunakan border `1px solid #1E293B` tanpa bayangan neon atau glassmorphism dekoratif.
- **Reduced motion**: Seluruh transisi dan animasi menghormati `@media (prefers-reduced-motion: reduce)`.
