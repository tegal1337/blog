---
title: 0l4bs | Cross-site scripting labs for web application security enthusiasts
date: '2020-10-11T14:00:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /0l4bs-cross-site-scripting-labs-for-web-application-security-enthusiasts/
author: Danang Avan Maulana
categories:
- XSS
tags: []
description: 0l4bs, lab latihan XSS buatan Tegal1337 berisi 20 tantangan dari level pemula sampai mahir, lengkap dengan cara instalasi lewat XAMPP atau Docker.
wp_id: 2648
cover:
  image: xl4bs-2B-25281-2529.png
  alt: 0l4bs | Cross-site scripting labs for web application security enthusiasts
  relative: true
authors:
- dalpan
---

XSS (Cross-Site Scripting) adalah salah satu kerentanan yang paling sering ditemukan di aplikasi web, bahkan di perusahaan besar seperti Google, Yahoo, dan Facebook. Coba lihat laporan bug bounty mereka, laporan XSS jumlahnya sangat banyak.

Kali ini saya ingin berbagi lab keamanan web yang saya buat, bernama **0l4bs | Cross-site scripting labs for web application security enthusiasts**.

## Apa itu 0l4bs?

0l4bs adalah kumpulan kode yang sengaja dibuat rentan terhadap XSS. Dengan 0l4bs, kalian bisa belajar dan berlatih seolah-olah sedang mencari celah XSS di aplikasi sungguhan, tanpa melanggar hukum.

Daftar tantangannya:

- Chall 1 | URL
- Chall 2 | Form
- Chall 3 | User-Agent
- Chall 4 | Referrer
- Chall 5 | Cookie
- Chall 6 | LocalStorage
- Chall 7 | Login Page
- Chall 8 | File Upload
- Chall 9 | Base64 Encoding
- Chall 10 | Removes Alert
- Chall 11 | Removes Script
- Chall 12 | Preg_replace
- Chall 13 | HTML Entities
- Chall 14 | Regex Filter #1
- Chall 15 | Regex Filter #2
- Chall 16 | Regex Filter #3
- Chall 17 | HTML Entities + URL Encode
- Chall 18 | HTML Entities #2 (Special Character)
- Chall 19 | HTML Entities #3 (Input Value)
- Chall 20 | HTML Entities #4 (Input Value + Capitalizes)

Urutan tantangan disusun dari level pemula hingga mahir. Berikut gambaran tampilannya:

[![](screenshoot-xl4bs.png)](screenshoot-xl4bs.png)

[![](screenshoot-xl4bs-2.png)](screenshoot-xl4bs-2.png)

## Instalasi

**Dengan XAMPP/LAMPP:**

1. Jalankan web server kalian (XAMPP/LAMPP).
2. Unduh source code-nya dari <https://github.com/tegal1337/0l4bs>.
3. Pindahkan ke folder `htdocs`.
4. Buka `http://localhost/xss-labs` (sesuaikan dengan nama folder).

**Dengan Docker**, memakai image yang sudah jadi:

```bash
docker run --name web-ctf -d -it -p 80:80 hightechsec/xsslabs
```

Atau build sendiri dari source:

```bash
git clone https://github.com/tegal1337/0l4bs
cd 0l4bs
docker build -t xsslabs .
docker run --name web-ctf -d -it -p 80:80 xsslabs
```

Setelah container berjalan, buka `http://localhost/` di browser.

Karena lab ini memang sengaja rentan, jalankan hanya di komputer sendiri atau jaringan lokal, dan jangan membukanya ke internet.

> **Catatan pembaruan:** demo online yang dulu tersedia di subdomain labs.tegalsec.org sudah tidak aktif. Gunakan instalasi lokal di atas.

Kalau kalian berhasil menyelesaikan minimal 15 tantangan, silakan kirim write-up atau *proof of concept*-nya ke van@tegalsec.org.
