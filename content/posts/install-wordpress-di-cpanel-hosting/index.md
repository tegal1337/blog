---
title: Install WordPress di cPanel Hosting
date: '2018-03-16T11:43:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /install-wordpress-di-cpanel-hosting/
author: Danang Avan Maulana
categories:
- Tutorial
- Wordpress
tags: []
description: Cara menginstal WordPress di hosting cPanel memakai auto installer Softaculous, plus tips keamanan dasar setelah instalasi.
wp_id: 3961
cover:
  image: wp-1.png
  alt: Install WordPress Di cPanel Hosting
  relative: true
authors:
- dalpan
---

[![](wp-1.png)](wp-1.png)

WordPress adalah CMS (*Content Management System*) *open source* untuk membuat website. Karena open source, WordPress punya komunitas dan dukungan yang sangat besar, sehingga menjadi salah satu cara termudah untuk membuat website atau blog.

WordPress juga bisa dipakai oleh orang yang belum paham pemrograman. WordPress dibangun dengan bahasa PHP dan memakai MySQL atau MariaDB sebagai database.

Yang perlu disiapkan untuk menginstal WordPress adalah **hosting dan domain**. Hosting biasanya sudah dilengkapi panel untuk mengelolanya, seperti **cPanel**. Instalasi WordPress sebenarnya sangat mudah, karena kita cukup memakai aplikasi *auto installer* yang tersedia di cPanel, misalnya:

- Softaculous
- Installatron
- WP Toolkit (di beberapa hosting)

Di sini saya memakai **Softaculous**. Langkah pertama, login ke cPanel kalian.

[![](export-2B-252820-2529.png)](export-2B-252820-2529.png)

Setelah itu, cari **Softaculous Apps Installer**, biasanya ada di bagian bawah dashboard, lalu klik.

[![](export-2B-252821-2529.png)](export-2B-252821-2529.png)

Pilih **WordPress**, lalu klik **Install**.

[![](export-2B-252822-2529.png)](export-2B-252822-2529.png)

Di tahap ini, isi formulir instalasi dengan benar dan lengkap:

- **Choose Protocol.** Pilih `https://` (atau `https://www.`). Hampir semua hosting sekarang menyediakan SSL gratis lewat AutoSSL/Let's Encrypt, jadi tidak ada alasan memakai HTTP biasa. Pastikan sertifikat SSL domain sudah aktif sebelum menginstal.
- **Choose Domain.** Pilih domain yang akan dipasangi WordPress.
- **In Directory.** Folder tempat WordPress diinstal. Kosongkan kalau ingin WordPress langsung tampil di domain utama.
- **Site Name.** Nama atau judul situs.
- **Site Description.** Tagline atau deskripsi singkat situs.
- **Admin Username.** Nama pengguna untuk login ke dashboard. Hindari `admin` atau nama domain, karena itu yang pertama kali ditebak saat serangan *brute force*.
- **Admin Password.** Gunakan password yang panjang dan unik.
- **Admin Email.** Gunakan email yang masih aktif, karena semua notifikasi dan reset password akan dikirim ke alamat ini.

[![](export-2B-252823-2529.png)](export-2B-252823-2529.png)

Setelah semua terisi, gulir ke bawah dan klik **Install**. Tunggu beberapa saat sampai prosesnya selesai. Sekarang kalian sudah punya website dengan WordPress. Detail instalasinya juga dikirim ke email admin.

**Setelah instalasi, jangan lupa:**

- Aktifkan pembaruan otomatis untuk WordPress, tema, dan plugin.
- Pasang hanya plugin dan tema dari sumber resmi. Plugin atau tema "nulled" (bajakan) sangat sering berisi *backdoor*.
- Aktifkan autentikasi dua faktor (2FA) untuk akun admin.

Kalau masih ada yang kurang jelas, silakan tanya di kolom komentar.
