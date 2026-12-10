# blog.tegalsec.org

Official Blog TegalSec — dimigrasi dari WordPress ke [Hugo](https://gohugo.io/) + GitHub Pages dengan tema `tegalsec` yang memakai desain situs utama tegalsec.org.

## Menulis post baru

```bash
hugo new content posts/judul-post-baru/index.md
```

Taruh gambar di folder yang sama dengan `index.md`, lalu panggil dengan `![alt](nama-gambar.png)`.
Front matter penting:

```yaml
title: "Judul"
date: 2026-12-10T10:00:00+07:00
url: /judul-post-baru/        # URL publik
author: Danang Avan M
categories: [Web Security]
tags: [idor, bug bounty]
cover:
  image: cover.png
  relative: true
```

Preview lokal: `hugo server` → http://localhost:1313

Push ke `main` → GitHub Actions otomatis build & deploy.

## Struktur

- `content/posts/<slug>/` — 154 post hasil migrasi (page bundle, gambar ikut di dalamnya)
- `content/categories/`, `content/tags/` — halaman kategori/tag, `slug` dijaga sama dengan URL WordPress (`/category/...`, `/tag/...`)
- `static/` — logo, favicon, `CNAME`
- `scripts/wp2hugo.py` — skrip konversi WordPress REST API → Hugo (untuk arsip)

## Tema

`themes/tegalsec/` — header, footer, CSS (`static/assets/css/style.css`) dan JS diambil dari tegalsec.org supaya tampilannya sama.
Tambahan khusus blog ada di `blog.css`, `chroma.css` (syntax highlight dark/light) dan `blog.js` (tombol copy kode, pencarian).
Kalau desain situs utama berubah, cukup salin ulang `style.css` dan `main.js`.

`/wp-json/wp/v2/posts/` dibuat otomatis (format mirip WordPress REST API) supaya widget "tulisan terbaru" di tegalsec.org tetap jalan.
