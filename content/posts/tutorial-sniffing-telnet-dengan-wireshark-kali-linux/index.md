---
title: Tutorial Sniffing Telnet dengan Wireshark (Kali Linux)
date: '2020-11-27T17:44:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-sniffing-telnet-dengan-wireshark-kali-linux/
author: Danang Avan Maulana
categories:
- Information Gathering
- Kali Linux
tags: []
description: Praktik menangkap lalu lintas Telnet dengan Wireshark untuk membuktikan bahwa username dan password Telnet dikirim tanpa enkripsi, dan kenapa SSH harus dipakai sebagai gantinya.
wp_id: 2636
cover:
  image: telnet.jpg
  alt: Tutorial Sniffing Telnet Dengan WireShark (Kali Linux)
  relative: true
authors:
- dalpan
---

[![](telnet.jpg)](telnet.jpg)

Kali ini saya memberikan tutorial cara melakukan *sniffing* (penyadapan) lalu lintas Telnet menggunakan Wireshark. Tujuannya untuk membuktikan secara langsung kenapa Telnet tidak aman.

Sebelumnya, apa itu Telnet dan Wireshark?

**Telnet** adalah protokol untuk mengakses perangkat lain dari jarak jauh lewat terminal berbasis teks, misalnya untuk mengonfigurasi server atau router. Masalahnya, Telnet mengirim semua data, **termasuk username dan password, dalam bentuk teks biasa** tanpa enkripsi.

**Wireshark** adalah *network protocol analyzer*, yaitu program untuk menangkap paket yang lewat di jaringan, lalu menyaring dan menampilkan isinya sedetail mungkin.

Wireshark gratis dan bisa diunduh dari situs resminya, [wireshark.org](https://www.wireshark.org/). Di Kali Linux, Wireshark biasanya sudah terpasang.

> **Penting:** praktikkan di lab sendiri, misalnya antara dua VM atau dari komputer kalian ke perangkat milik sendiri. Menyadap lalu lintas jaringan orang lain tanpa izin adalah tindak pidana.

## Langkah-langkah

**1. Buka Wireshark.**

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.40.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.40.jpeg)

**2. Pilih interface** yang akan dipantau. Saya memakai Wi-Fi, jadi interface-nya `wlan0`. Wireshark langsung mulai menangkap paket.

Agar tampilan lebih rapi, isi kolom filter dengan `telnet` atau `tcp.port == 23`.

**3. Buat koneksi Telnet** dari terminal ke perangkat lab, lalu login dengan username dan password:

```bash
telnet 192.168.1.10
```

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.52.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.52.jpeg)

**4. Lihat hasilnya di Wireshark.** Cari paket Telnet, klik kanan, pilih **Follow → TCP Stream**. Akan muncul tampilan seperti ini:

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.20.01.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.20.01.jpeg)

Username dan password Telnet terlihat jelas. Huruf username kadang tampil dobel, karena server mengirim balik (*echo*) setiap karakter yang diketik.

## Kenapa ini penting?

Di jaringan kabel yang memakai switch, komputer biasa hanya bisa melihat lalu lintasnya sendiri. Tapi penyerang yang berada di posisi tengah, misalnya lewat ARP spoofing, Wi-Fi publik, atau perangkat jaringan yang sudah dibobol, bisa melihat lalu lintas orang lain. Dengan Telnet, password langsung terbaca.

Karena itu, **jangan gunakan Telnet** untuk mengelola perangkat. Gunakan **SSH**, yang mengenkripsi seluruh sesi, dan matikan layanan Telnet di router atau server jika tidak dipakai.

Kalau ada yang kurang jelas, silakan tanya di kolom komentar.
