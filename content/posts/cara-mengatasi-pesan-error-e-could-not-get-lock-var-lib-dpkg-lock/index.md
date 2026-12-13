---
title: 'Cara Mengatasi Pesan Error "E: Could not get lock /var/lib/dpkg/lock"'
date: '2018-03-08T01:10:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /cara-mengatasi-pesan-error-e-could-not-get-lock-var-lib-dpkg-lock/
author: Danang Avan Maulana
categories:
- Linux
tags: []
description: Penyebab error "Could not get lock /var/lib/dpkg/lock" di Debian, Ubuntu, dan Kali Linux, serta cara mengatasinya dengan aman tanpa merusak database paket.
wp_id: 3973
authors:
- dalpan
---

Error ini termasuk yang paling sering ditemui pengguna Linux berbasis Debian (Ubuntu, Kali Linux, dan lainnya), terutama yang masih baru. Bagi pemula, pesan ini cukup membingungkan.

[![](Fix-Could-not-get-lock-Error-Ubuntu-c80536.png)](Fix-Could-not-get-lock-Error-Ubuntu-917f96.png)

Pesannya biasanya muncul saat kita menginstal sesuatu lewat terminal:

```text
E: Could not get lock /var/lib/dpkg/lock - open (11: Resource temporarily unavailable)
E: Unable to lock the administration directory (/var/lib/dpkg/), is another process using it?
```

Di versi yang lebih baru, nama filenya bisa juga `/var/lib/dpkg/lock-frontend`.

## Apa penyebabnya?

Dari pesannya sudah terlihat: *could not get lock* dan *unable to lock the administration directory*. Artinya `dpkg` tidak bisa mengunci direktori `/var/lib/dpkg/` karena direktori itu sedang dikunci oleh proses lain. Kunci ini sengaja ada supaya dua proses tidak mengubah database paket secara bersamaan.

Pertanyaan di akhir pesan, *is another process using it?*, adalah petunjuknya. Proses yang sering memegang kunci ini antara lain:

- `apt` atau `apt-get` lain yang masih berjalan di terminal lain;
- pembaruan otomatis (`unattended-upgrades`) yang berjalan di latar belakang, biasanya beberapa menit setelah komputer dinyalakan;
- aplikasi grafis seperti Software Center atau Update Manager.

## Cara mengatasinya

**1. Cek proses yang sedang memakai apt/dpkg.**

```bash
ps aux | grep -E 'apt|dpkg' | grep -v grep
```

Kalau ada proses pembaruan yang berjalan, cara paling aman adalah **menunggu** sampai selesai. Setelah selesai, kuncinya akan dilepas dengan sendirinya.

**2. Kalau prosesnya macet (hang), hentikan proses tersebut**, bukan langsung menghapus file kuncinya:

```bash
sudo kill <PID>
```

**3. Hapus file kunci hanya jika sudah dipastikan tidak ada proses apt/dpkg yang berjalan.** Misalnya setelah komputer mati mendadak saat menginstal:

```bash
sudo rm /var/lib/dpkg/lock-frontend /var/lib/dpkg/lock
sudo rm /var/cache/apt/archives/lock /var/lib/apt/lists/lock
```

Menghapus file kunci ketika masih ada proses yang berjalan bisa merusak database paket, jadi jangan dijadikan langkah pertama.

**4. Perbaiki konfigurasi paket yang mungkin terputus di tengah jalan**, lalu perbarui seperti biasa:

```bash
sudo dpkg --configure -a
sudo apt update && sudo apt upgrade
```

Perhatikan bahwa `sudo` perlu ditulis untuk setiap perintah. Pada `sudo apt-get update && apt-get upgrade`, perintah kedua berjalan tanpa hak root dan akan gagal. Komputer juga tidak perlu di-reboot.

Semoga membantu.
