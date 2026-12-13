---
title: Fix Repository Kali Linux (Unable to locate package)
date: '2018-04-26T09:21:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /fix-repository-kali-linux-unable-to-locate/
author: Danang Avan Maulana
categories:
- Linux
- Tutorial
tags: []
description: Cara mengatasi error "Unable to locate package" di Kali Linux dengan memperbaiki /etc/apt/sources.list ke repository resmi kali-rolling.
wp_id: 3949
cover:
  image: download-2B-25281-2529.jpeg
  alt: Fix Repository Kali Linux (Unable to locate)
  relative: true
authors:
- dalpan
---

[![](download-2B-25281-2529.jpeg)](download-2B-25281-2529.jpeg)

Kali ini saya berbagi cara mengatasi error **Unable to locate package** yang muncul saat menginstal sesuatu lewat terminal Kali Linux. Banyak yang mengeluhkan masalah ini.

[![](hehehhe.jpg)](hehehhe.jpg)

Penyebab paling umum adalah isi file `/etc/apt/sources.list` yang kosong, salah, atau memakai repository yang sudah tidak berlaku, sehingga `apt` tidak menemukan daftar paketnya. Penyebab lain: kalian belum menjalankan `apt update` setelah instalasi.

## Cara mengatasinya

**1. Cadangkan file lama dulu**, supaya bisa dikembalikan kalau ada yang salah:

```bash
sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak
```

**2. Buka file `sources.list`.** Versi lama artikel ini memakai Leafpad, yang sekarang sudah tidak terpasang secara bawaan. Pakai `nano` saja:

```bash
sudo nano /etc/apt/sources.list
```

**3. Ganti isinya dengan repository resmi Kali:**

```text
deb http://http.kali.org/kali kali-rolling main contrib non-free non-free-firmware
# Untuk akses source package, hapus tanda # di baris berikut:
# deb-src http://http.kali.org/kali kali-rolling main contrib non-free non-free-firmware
```

Komponen `non-free-firmware` ditambahkan sejak Kali 2023.1. Di versi lama cukup `main contrib non-free`.

Simpan dengan **Ctrl+O**, Enter, lalu keluar dengan **Ctrl+X**.

**4. Perbarui daftar paket:**

```bash
sudo apt update
```

Tunggu sampai selesai, lalu coba lagi instal tool yang sebelumnya gagal.

Kalau masih muncul *Unable to locate package*, pastikan nama paketnya benar dengan `apt search nama-paket`. Bisa jadi nama paketnya memang berbeda atau tool tersebut tidak ada di repository Kali.

Kalau `apt update` menampilkan error kunci GPG, lihat artikel [Pesan Error di Terminal Kali Linux dan Cara Mengatasinya](/pesan-error-di-terminal-kali-linux-dan-cara-mengatasinya/).
