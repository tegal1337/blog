---
title: Kali Linux untuk Windows 10 Telah Hadir di Microsoft Store
date: '2018-03-09T12:17:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /kali-linux-untuk-windows-10-telah-hadir-di-microsoft-store/
author: Danang Avan Maulana
categories:
- Info IT
tags: []
description: Kali Linux kini bisa dipasang di Windows lewat Windows Subsystem for Linux (WSL). Cara instal versi lama dan versi terbaru dengan perintah wsl --install.
wp_id: 3969
authors:
- dalpan
---

Kabar gembira bagi pengguna Windows: Kali Linux sekarang tersedia di Microsoft Store dan bisa dijalankan langsung di Windows.

[![](export--283-29-981de0.png)](export--283-29-90a90b.png)

Fitur yang memungkinkan ini adalah **Windows Subsystem for Linux (WSL)**, yaitu lapisan di Windows untuk menjalankan distro Linux tanpa dual boot atau mesin virtual. Sebelumnya distro seperti Ubuntu, SUSE Linux Enterprise, dan openSUSE sudah lebih dulu tersedia di Microsoft Store, dan sekarang Kali Linux ikut hadir.

Seperti yang mungkin sudah kalian ketahui, Kali Linux adalah distro Linux open source yang banyak dipakai untuk pengujian penetrasi (*penetration testing*).

Perlu dicatat, Kali Linux di WSL terpasang dalam kondisi **minimal**, tanpa tools pentest yang biasanya sudah ada di versi instalasi penuh. Tools tersebut perlu dipasang sendiri.

## Cara instal (Windows 10 versi lama)

Sebelum menginstal Kali, pastikan fitur WSL sudah aktif. Cari **Turn Windows features on or off** di kotak pencarian, centang **Windows Subsystem for Linux**, lalu klik **OK** dan restart.

[![](export--281-29-a4f80c.png)](export--281-29-ed9872.png)

Setelah itu buka halaman [Kali Linux di Microsoft Store](https://apps.microsoft.com/detail/9pkr34tncv07), klik **Get**, lalu tunggu sampai terpasang. Saat pertama kali dijalankan, buat username dan password Linux sesuai permintaan di jendela konsol. Untuk membuka Kali lagi, ketik `kali` di Command Prompt atau klik ikon Kali di Start Menu.

## Cara instal di Windows versi terbaru

> **Catatan pembaruan:** di Windows 10 versi baru dan Windows 11, langkahnya sudah jauh lebih sederhana.

Buka PowerShell atau Command Prompt sebagai Administrator, lalu jalankan:

```powershell
wsl --install -d kali-linux
```

Perintah ini mengaktifkan WSL (bila belum aktif) sekaligus memasang Kali Linux. Setelah selesai, pasang paket tools sesuai kebutuhan, misalnya:

```bash
sudo apt update
sudo apt install -y kali-linux-default
```

Kali juga menyediakan **Win-KeX** (`sudo apt install -y kali-win-kex`) untuk menjalankan desktop grafis Kali di atas WSL.
