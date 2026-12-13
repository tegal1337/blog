---
title: Pesan Error di Terminal Kali Linux dan Cara Mengatasinya
date: '2018-03-09T07:09:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /pesan-error-di-terminal-kali-linux-dan-cara-mengatasinya/
author: Danang Avan Maulana
categories:
- Linux
tags: []
description: Cara mengatasi error yang sering muncul saat update Kali Linux, termasuk masalah kunci GPG repository (dengan cara terbaru) dan error dpkg returned an error code (1).
wp_id: 3970
authors:
- dalpan
---

Kalau kalian membaca artikel ini, mungkin kalian sedang mengalami masalah di terminal, misalnya muncul error saat menjalankan update dan upgrade di Kali Linux. Berikut beberapa error yang sering terjadi dan cara mengatasinya.

[![](1_x1BE4941v8loKN3yPMMFQQ-c75130.png)](1_x1BE4941v8loKN3yPMMFQQ-3ca8e7.png)

## 1. Error kunci GPG repository

Contoh pesannya:

```text
The following signatures were invalid: ...
The following signatures couldn't be verified because the public key is not available: NO_PUBKEY ...
```

Error ini muncul ketika kunci (*key*) yang dipakai Kali untuk menandatangani repository sudah kedaluwarsa atau diganti, sementara sistem kalian masih memakai kunci lama.

> **Catatan pembaruan:** versi lama artikel ini memakai perintah `apt-key add`. Cara itu sudah usang (*deprecated*) di Debian dan Kali. Gunakan cara di bawah ini.

Unduh keyring resmi Kali yang terbaru langsung ke lokasi yang dibaca apt:

```bash
sudo wget https://archive.kali.org/archive-keyring.gpg -O /usr/share/keyrings/kali-archive-keyring.gpg
```

Ini juga cara resmi yang dianjurkan tim Kali saat mereka mengganti kunci repository pada April 2025. Setelah itu, perbarui seperti biasa:

```bash
sudo apt update && sudo apt full-upgrade
```

Untuk memastikan isi keyring-nya, kalian bisa melihat daftar kuncinya:

```bash
gpg --no-default-keyring --keyring /usr/share/keyrings/kali-archive-keyring.gpg -k
```

## 2. Error `Sub-process /usr/bin/dpkg returned an error code (1)`

Error ini biasanya muncul karena instalasi paket sebelumnya terputus atau ada paket yang rusak. Jalankan perintah berikut secara berurutan:

```bash
sudo dpkg --configure -a
sudo apt -f install
sudo apt clean
sudo apt autoremove
```

`dpkg --configure -a` menyelesaikan konfigurasi paket yang tertunda, sedangkan `apt -f install` memperbaiki dependensi yang rusak. Setelah itu jalankan lagi:

```bash
sudo apt update && sudo apt full-upgrade
```

Kalau error masih muncul, baca beberapa baris di atas pesan error. Biasanya di situ tertulis nama paket yang bermasalah, dan itu petunjuk utama untuk langkah berikutnya.

Semoga membantu.
