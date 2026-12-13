---
title: Tutorial Setting Custom Domain .tech di Blogspot
date: '2018-03-08T01:19:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-setting-costum-domain-tech-di-blogspot/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: Langkah menghubungkan domain .tech (atau domain lain) ke blog Blogspot dengan A record dan CNAME, plus catatan soal promo domain gratis yang sudah tidak berlaku.
wp_id: 3972
authors:
- dalpan
---

[![](tech-c89430.png)](tech-8a7d00.png)

Banyak yang bertanya bagaimana cara memasang domain .tech di Blogspot (Blogger), jadi saya tulis tutorial singkatnya.

> **Catatan pembaruan:** dulu ada promo domain .tech gratis lewat program tertentu, dan tautan panduannya yang sempat saya cantumkan di sini sudah tidak aktif. Langkah di bawah tetap berlaku untuk domain apa pun yang kamu kelola sendiri, karena yang menentukan hanyalah pengaturan DNS-nya. Tampilan panel di registrar kamu mungkin berbeda dengan screenshot.

## Langkah 1: Siapkan domain di panel registrar

- Login ke panel pengelola domain kalian (untuk domain .tech saat itu `controlpanel.tech`).
- Pilih **Manage Domain → List Order**.
- Pilih nama domain yang ingin diatur.

[![](export--281-29-4148e9.png)](export--281-29-01d035.png)

- Aktifkan **Theft Protection** (ubah dari *Disabled* menjadi *Enabled*). Fitur ini mengunci domain agar tidak bisa dipindah ke registrar lain tanpa izin. Ini langkah keamanan yang baik, meski tidak wajib untuk menghubungkan domain ke Blogger.

[![](export--282-29-3e9951.png)](export--282-29-a6163a.png)

- Masuk ke **DNS Management**, lalu klik **Add A Record**.
- Tambahkan empat A record untuk domain utama (*apex*) yang mengarah ke IP Google berikut:
  - `216.239.32.21`
  - `216.239.34.21`
  - `216.239.36.21`
  - `216.239.38.21`

## Langkah 2: Atur domain di Blogger

Login ke Blogger, buka **Settings (Setelan)**, lalu di bagian **Custom domain (Domain kustom)** tulis nama domain kalian lengkap dengan `www`, misalnya `www.namadomain.tech`.

Pada percobaan pertama, Blogger biasanya menampilkan pesan error berisi dua record CNAME yang harus ditambahkan. Itu wajar.

[![](export--284-29-1badac.png)](export--284-29-a2ed28.png)

## Langkah 3: Tambahkan dua CNAME

Kembali ke panel domain dan tambahkan dua **CNAME record** sesuai yang diminta Blogger:

- `www` → `ghs.google.com`
- CNAME kedua berupa kode verifikasi unik milik akun kalian (nama dan tujuannya disebutkan di pesan error tadi).

[![](export--285-29-ff183c.png)](export--285-29-a2458f.png)

## Langkah 4: Simpan

- Kembali ke Blogger dan klik **Save**.
- Kalau masih error, tunggu beberapa saat sampai DNS terpropagasi, lalu klik **Save** lagi.
- Setelah tersimpan, aktifkan juga **Redirect domain** (agar `namadomain.tech` diarahkan ke `www.namadomain.tech`) dan **HTTPS** di setelan Blogger.

Selesai, blog kalian sekarang memakai domain sendiri. Kalau ada langkah yang kurang jelas, silakan tulis di kolom komentar.
