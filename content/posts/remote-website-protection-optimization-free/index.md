---
title: Remote Website Protection & Optimization (Free)
date: '2018-07-18T15:34:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /remote-website-protection-optimization-free/
author: Danang Avan Maulana
categories:
- Security Tips
tags: []
description: Cara kerja layanan perlindungan website berbasis reverse proxy seperti DDoS-Guard, fitur-fiturnya, dan hal yang perlu diperhatikan sebelum memakainya.
wp_id: 2697
authors:
- dalpan
---

[![](Screenshot_2019-10-27-DDoS-Protection-and-Mitigation-Anti-DDoS-DDoS-GUARD-fa3c4b.png)](Screenshot_2019-10-27-DDoS-Protection-and-Mitigation-Anti-DDoS-DDoS-GUARD-fa3c4b.png)

Yang saya bahas di sini adalah *remote website protection*, yaitu lapisan keamanan tambahan untuk website yang dipasang di depan server kita. Salah satu penyedianya adalah [DDoS-Guard](https://ddos-guard.net/), yang saat artikel ini ditulis menyediakan paket gratis.

## Cara kerjanya

Layanan ini memakai teknologi **reverse proxy**. Setelah A record DNS domain kita diubah ke alamat IP milik penyedia, permintaan pengunjung tidak langsung menuju server kita, melainkan ke server penyedia lebih dulu. Lalu lintas yang masuk disaring dari permintaan yang tidak wajar (serangan DDoS, brute force, SQL injection, dan sebagainya), baru kemudian diteruskan ke server asli.

Jika fitur CDN diaktifkan, konten statis disajikan dari node penyedia yang paling dekat dengan pengunjung. Ini mengurangi beban server asli dan mempercepat waktu muat halaman.

## Fitur yang ditawarkan

Menurut penyedianya:

- Perlindungan *real-time* terhadap berbagai jenis serangan DDoS
- Menyembunyikan alamat IP dan lokasi server asli
- *Load balancing* antar-web server
- Kompatibel dengan berbagai jenis website
- Opsi saluran khusus ke server asli (GRE, IPIP, L2/L3 VPN)

Untuk pemrosesan dan pengiriman lalu lintas web:

- Analisis dan penyaringan lalu lintas
- *Content Delivery Network* (CDN)
- *Web Application Firewall* (WAF)
- Pemrosesan lalu lintas HTTPS
- Sertifikat SSL gratis dari Let's Encrypt
- Pengelolaan *access control list*
- Perlindungan subdomain
- Dukungan HTTP/2 dan TLS 1.3
- Pemantauan pengunjung secara *real-time*
- Layanan DNS gratis di server DDoS-Guard
- GUI dan API untuk pengelolaan layanan

## Yang perlu diperhatikan

- **Sembunyikan IP asli dengan benar.** Proteksi reverse proxy tidak ada gunanya kalau IP server asli masih bisa ditemukan, misalnya dari riwayat DNS, subdomain lain yang tidak diproksikan, atau header email. Batasi server asli agar hanya menerima koneksi dari IP penyedia.
- **Semua lalu lintas melewati penyedia**, termasuk HTTPS yang didekripsi di server mereka. Pilih penyedia yang kalian percaya.
- **Paket dan fitur gratis bisa berubah.** Cek halaman paket terbaru sebelum mendaftar. Alternatif serupa yang populer adalah Cloudflare.

Semoga bermanfaat.
