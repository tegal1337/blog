---
title: Cara Instalasi dan Penggunaan SQLiv
date: '2018-04-26T09:07:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /how-to-instalation-use-sqliv/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: SQLiv, tool Python untuk mencari situs yang berpotensi rentan SQL injection lewat dorking mesin pencari. Cara instal, cara pakai, dan catatan etika serta kompatibilitas.
wp_id: 3951
cover:
  image: Screenshot-2Bfrom-2B2017-12-22-2B04-07-04.png
  alt: How To Instalation & Use SQLiv
  relative: true
authors:
- dalpan
---

[![](Screenshot-2Bfrom-2B2017-12-22-2B04-07-04.png)](Screenshot-from-2017-12-22-04-07-04-f607c8.png)

Kali ini saya menulis tentang cara memakai tool **SQLiv**.

SQLiv adalah tool berbasis Python untuk mempermudah *dorking*, yaitu mencari situs yang berpotensi rentan SQL injection lewat mesin pencari. Cara kerjanya: SQLiv mengambil daftar URL dari hasil pencarian dengan dork tertentu, lalu mengecek apakah URL tersebut menampilkan pesan error SQL ketika parameternya diberi karakter khusus.

## Instalasi

```bash
git clone https://github.com/Hadesy2k/sqliv && cd sqliv
pip install -r requirements.txt
python setup.py -i
```

## Penggunaan

```bash
sqliv -d "dork" -e google
```

Opsi `-d` untuk dork, dan `-e` untuk memilih mesin pencari. Untuk mengecek satu target tertentu, gunakan `-t`:

```bash
sqliv -t "http://lab.local/index.php?id=1"
```

Video demonya bisa dilihat di bawah ini.

<iframe allowfullscreen="" data-thumbnail-src="https://i.ytimg.com/vi/t42dnaB_jNI/0.jpg" frameborder="0" height="266" loading="lazy" src="https://www.youtube.com/embed/t42dnaB_jNI?feature=player_embedded" width="320"></iframe>

> **Catatan pembaruan:**
>
> - SQLiv dibuat untuk Python 2 dan sudah lama tidak dikembangkan. Di distro modern, instalasinya bisa gagal tanpa penyesuaian.
> - Mesin pencari sekarang cepat memblokir permintaan otomatis, sehingga fitur dorking-nya sering tidak mengembalikan hasil.
> - Pesan error SQL hanyalah indikasi, bukan bukti kerentanan. Verifikasi manual atau dengan tool seperti sqlmap tetap diperlukan.
> - **Memindai situs yang tidak kalian miliki atau tidak memberi izin melanggar hukum.** Gunakan hanya untuk lab sendiri atau program bug bounty yang cakupannya mengizinkan.
