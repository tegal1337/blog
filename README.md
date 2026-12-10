# blog.tegalsec.org

Official Blog TegalSec — dimigrasi dari WordPress ke [Hugo](https://gohugo.io/) + GitHub Pages (tema [PaperMod](https://github.com/adityatelange/hugo-PaperMod)).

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
