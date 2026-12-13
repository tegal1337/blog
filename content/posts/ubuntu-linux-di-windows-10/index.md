---
title: Ubuntu Linux di Windows 10
date: '2018-03-11T09:00:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /ubuntu-linux-di-windows-10/
author: Danang Avan Maulana
categories:
- Info IT
tags: []
description: Ubuntu kini bisa dipasang dari Microsoft Store dan berjalan di Windows 10 lewat Windows Subsystem for Linux (WSL). Cara instal versi lama dan versi terbaru.
wp_id: 3965
authors:
- dalpan
---

Berita ini sebenarnya sudah lama dan sudah dibahas di banyak tempat, tapi ternyata masih banyak orang yang belum tahu.

Pada Mei 2017, Microsoft mengumumkan bahwa Ubuntu akan hadir di Windows Store (sekarang Microsoft Store).

[![](ubu-cea5a8.png)](ubu-cea5a8.png)

Ubuntu kini sudah tersedia di Store dengan deskripsi kurang lebih: "Ubuntu di Windows memungkinkan kamu memakai terminal Ubuntu dan menjalankan utilitas command line Ubuntu, termasuk bash, ssh, git, apt, dan banyak lagi." Ubuntu berjalan berdampingan dengan Windows 10 lewat **Windows Subsystem for Linux (WSL)** dan bisa mengakses file di Windows.

Saat pengumuman itu, Terry Myerson dari Microsoft menjelaskan kurang lebih seperti ini:

*"Kami menyederhanakan instalasi Ubuntu dengan menghadirkannya di Windows Store. Kami juga bekerja sama dengan SUSE dan Fedora agar keduanya bisa berjalan di Windows Subsystem for Linux dan hadir di Windows Store. Windows kini menjadi satu-satunya platform yang bisa menjalankan aplikasi Windows dan Linux secara berdampingan."*

## Cara instal (Windows 10 versi lama)

[![](ubuntuwin-bd853d.png)](ubuntuwin-6369e6.png)

- Buka **Control Panel** dan klik **Programs**.
- Pilih **Turn Windows features on or off**.
- Centang **Windows Subsystem for Linux**, lalu klik **OK**.
- Restart komputer.
- Unduh [Ubuntu dari Microsoft Store](https://apps.microsoft.com/detail/9nblggh4msv6), jalankan, lalu buat username dan password Linux.

## Cara instal di Windows versi terbaru

> **Catatan pembaruan:** di Windows 10 versi baru dan Windows 11, cukup satu perintah.

Buka PowerShell sebagai Administrator, lalu jalankan:

```powershell
wsl --install
```

Secara bawaan, perintah ini mengaktifkan WSL dan memasang Ubuntu. Untuk melihat distro lain yang tersedia, gunakan `wsl --list --online`.

Sumber: techlinu.com
