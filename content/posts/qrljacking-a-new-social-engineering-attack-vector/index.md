---
title: QRLJacking, Vektor Serangan Social Engineering lewat Login QR Code
date: '2018-12-08T01:41:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /qrljacking-a-new-social-engineering-attack-vector/
author: Danang Avan Maulana
categories:
- Exploit
- Hacking
- Tools
- WhatsApp
tags: []
description: Cara kerja QRLJacking (Quick Response Code Login Jacking), serangan pembajakan sesi lewat fitur "Login with QR Code", contoh pada WhatsApp Web, dan cara mencegahnya.
wp_id: 2692
authors:
- dalpan
---

**QRLJacking** (*Quick Response Code Login Jacking*) adalah vektor serangan *social engineering* sederhana untuk membajak sesi (*session hijacking*). Serangan ini memengaruhi aplikasi yang memakai fitur **"Login with QR Code"** sebagai cara masuk ke akun. Singkatnya: korban tanpa sadar memindai QR code login milik penyerang, sehingga yang masuk ke akun korban justru perangkat penyerang.

Teknik ini dipublikasikan sebagai riset OWASP oleh Mohamed A. Baset dan tersedia sebagai framework open source.

## Bagaimana alurnya?

Fitur login QR biasanya bekerja seperti ini: situs menampilkan QR code berisi token sesi sementara, lalu pengguna memindainya dengan aplikasi di HP yang sudah login. Setelah dipindai, browser yang menampilkan QR code itu langsung masuk ke akun.

Masalahnya, QR code itu tidak terikat ke browser yang menampilkannya. Penyerang memanfaatkannya dengan cara:

1. **Membuka halaman login QR yang asli** (misalnya WhatsApp Web) di browser milik penyerang, lalu terus mengambil QR code yang selalu diperbarui di halaman tersebut.
2. **Menyalin QR code itu ke halaman phishing** secara *real-time*. Biasanya halaman tiruan yang meyakinkan, misalnya "scan untuk klaim hadiah" atau halaman login palsu. Di sisi server, penyerang cukup menyiapkan script untuk menerima gambar QR code terbaru dan menampilkannya di halaman phishing.
3. **Mengirim tautan halaman phishing ke korban.**
4. **Korban memindai QR code** dengan aplikasinya. Karena QR code itu asli milik layanan, aplikasi menganggapnya sah, dan sesi login diberikan ke browser penyerang.

**Demo video:** menyerang WhatsApp Web dan serangan MITM untuk menyisipkan QR code WhatsApp palsu.

<iframe allowfullscreen="" data-thumbnail-src="https://i.ytimg.com/vi/JCoPSdQvESc/0.jpg" frameborder="0" height="266" loading="lazy" src="https://www.youtube.com/embed/JCoPSdQvESc?feature=player_embedded" width="320"></iframe>

## Layanan yang dilaporkan rentan saat riset dipublikasikan

Daftar ini berasal dari riset aslinya, dan banyak layanan sudah menambahkan proteksi sejak itu:

- **Aplikasi chat:** WhatsApp, WeChat, Line, Weibo, QQ
- **Layanan email:** QQ Mail, Yandex Mail
- **E-commerce:** Alibaba, AliExpress, Taobao, Tmall, 1688.com, Alimama, Taobao Trips
- **Perbankan dan pembayaran online:** Alipay, Yandex Money, TenPay
- **Layanan akun terpusat:** Yandex Passport (Yandex Mail, Yandex Money, Yandex Maps, dan lainnya)
- **Manajemen perangkat:** AirDroid
- **Lainnya:** MyDigiPass, Zapper dan plugin WordPress Login by QR Code, Trustly App, Yelophone, Alibaba YunOS

## Cara mencegahnya

**Untuk pengguna:**

- **Hanya pindai QR code login dari layar perangkat kalian sendiri**, yang alamatnya kalian ketik sendiri. Jangan pernah memindai QR code login yang ditemukan di situs lain, pesan, atau dikirim orang.
- Rutin cek **Perangkat Tertaut** (*Linked devices*) di WhatsApp dan aplikasi sejenis, lalu keluarkan sesi yang tidak dikenal.

**Untuk pengembang:**

- Tampilkan **konfirmasi yang jelas** di aplikasi saat pemindaian: perangkat apa, lokasi atau IP mana, dan aplikasi apa yang akan login.
- Ikat sesi QR ke karakteristik browser yang menampilkannya, dan buat masa berlaku token sesingkat mungkin.
- Beri notifikasi ke pengguna setiap kali ada login baru lewat QR code.

> **Catatan pembaruan:** langkah eksploitasi di versi lama artikel ini (mengubah pengaturan keamanan browser dan memakai modul Greasemonkey) sudah tidak relevan dengan versi WhatsApp Web sekarang, jadi saya ringkas menjadi penjelasan alur serangannya saja.
