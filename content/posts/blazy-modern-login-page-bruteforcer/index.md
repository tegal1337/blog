---
title: '[Blazy] Modern Login Page Bruteforcer'
date: '2018-07-15T20:40:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /blazy-modern-login-page-bruteforcer/
author: Danang Avan Maulana
categories:
- Tools
tags: []
description: Blazy, tool Python untuk brute force halaman login dengan daftar username dan password sekaligus, plus deteksi CSRF, clickjacking, dan WAF. Fitur, cara pakai, dan catatannya.
wp_id: 2699
authors:
- dalpan
---

**Blazy** adalah tool *penetration testing* yang dikembangkan oleh UltimateHackers (sekarang dikenal sebagai s0md3v) untuk melakukan *brute force* halaman login. Tool ini memakai daftar username dan daftar password sekaligus, lalu mencoba kombinasinya secara otomatis pada form login.

## Fitur

- Penentuan target yang mudah
- Deteksi form login dan pesan error secara otomatis
- Pemindai CSRF dan *clickjacking*
- Deteksi Cloudflare dan WAF
- Pengecekan *login bypass* dengan SQL injection
- Rencana pengembangan saat itu: *multi-threading* dan deteksi form yang lebih baik

## Kebutuhan

- BeautifulSoup
- Mechanize

## Cara pakai

```bash
git clone https://github.com/s0md3v/Blazy
cd Blazy
pip install -r requirements.txt
python blazy.py
```

> **Catatan pembaruan:**
>
> - Blazy ditulis untuk Python 2 dan repository-nya sudah tidak dikembangkan lagi. Untuk pengujian modern, Burp Suite (Intruder), `hydra`, atau `ffuf` lebih andal.
> - Banyak situs sekarang memakai CAPTCHA, *rate limiting*, dan penguncian akun, sehingga brute force sederhana mudah terdeteksi dan diblokir.
> - Brute force pada sistem tanpa izin tertulis adalah tindak pidana. Gunakan hanya di lab sendiri atau pada target yang secara eksplisit mengizinkannya.

Credit: UltimateHackers / s0md3v
