---
title: Cara Menjalankan File PHP dengan XAMPP di Windows
date: '2018-04-12T23:50:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /cara-menjalankan-file-php-dengan-xampp-di-windows/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: Tutorial singkat menjalankan file PHP di komputer sendiri memakai XAMPP di Windows, dari menyalakan Apache sampai membaca pesan error PHP.
wp_id: 3954
cover:
  image: 27721067_1439693716157727_457680624_n-1.png
  alt: Cara Menjalankan File PHP Dengan XAMPP Di Windows
  relative: true
authors:
- dalpan
---

Kali ini saya berbagi tutorial sederhana untuk menjalankan file PHP dengan XAMPP di Windows.

Pertama, unduh XAMPP dari situs resminya, [apachefriends.org](https://www.apachefriends.org/), lalu instal. Setelah itu buka **XAMPP Control Panel** dan klik **Start** pada **Apache**.

[![](27721067_1439693716157727_457680624_n-1.png)](27721067_1439693716157727_457680624_n-1.png)

Selanjutnya buka folder instalasi XAMPP. Di komputer saya lokasinya `C:\xampp`. Masuk ke folder `htdocs`, lalu buat folder baru untuk project kalian. Di contoh ini saya membuat folder bernama `shell`. Simpan file PHP kalian di folder tersebut.

[![](27591896_1439701532823612_1802172102_n.png)](27591896_1439701532823612_1802172102_n.png)

Sekarang panggil file tersebut lewat *localhost*. Buka browser dan masukkan URL:

```text
http://localhost/shell/tester.php
```

Keterangan:

- `shell` adalah folder project kita
- `tester.php` adalah file PHP kita

Hasilnya akan tampil seperti ini:

[![](27658488_1439704676156631_1302606804_n.png)](27658488_1439704676156631_1302606804_n.png)

[![](27710576_1439705012823264_2132762195_o.png)](27710576_1439705012823264_2132762195_o.png)

Mudah, bukan? Kalau ada kesalahan penulisan kode, PHP akan menampilkan peringatan seperti ini:

```text
Parse error: syntax error, unexpected ';' in C:\xampp\htdocs\shell\tester.php on line 7
```

Pesan itu memberi tahu jenis kesalahan, file, dan nomor barisnya. Buka file tersebut, periksa baris yang disebutkan (dan baris sebelumnya), lalu perbaiki.

**Catatan:** XAMPP dirancang untuk pengembangan di komputer sendiri, bukan untuk server produksi. Konfigurasi bawaannya longgar (misalnya akun root MySQL tanpa password), jadi jangan membuka XAMPP ke jaringan publik.

Semoga bermanfaat.
