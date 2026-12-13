---
title: Tutorial Mengalihkan (Redirect) URL Otomatis ke Blog yang Kita Inginkan
date: '2018-05-14T08:30:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-mengalihkan-redirect-url-otomatis-ke-blog-yang-kita-inginkan/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: Cara mengalihkan pengunjung blog lama ke blog baru dengan JavaScript dan meta refresh di Blogger atau WordPress, plus kenapa redirect 301 di sisi server lebih baik untuk SEO.
wp_id: 3946
cover:
  image: export-2B-252829-2529.png
  alt: Tutorial Mengalihkan (Redirect) Url Otomatis Ke Blog Yang Kita Inginkan
  relative: true
authors:
- dalpan
---

Sudah lama tidak menulis, kali ini saya menjelaskan cara mengalihkan (*redirect*) URL blog secara otomatis ke blog yang kita inginkan.

Masalah ini sering dihadapi orang yang punya blog lama dan ingin pindah ke blog baru tanpa kehilangan pengunjung. Cara di bawah bisa dipakai, terutama di platform yang tidak memberi akses ke pengaturan server, seperti Blogger.

[![](export-2B-252829-2529.png)](export-2B-252829-2529.png)

> **Catatan pembaruan:** kalau kalian punya akses ke server atau hosting, gunakan **redirect 301 di sisi server** (lewat `.htaccess`, konfigurasi Nginx, atau plugin redirect di WordPress). Mesin pencari memahami 301 sebagai "halaman ini pindah permanen", sehingga peringkat SEO ikut berpindah ke alamat baru. Redirect lewat JavaScript atau meta refresh hanya pilihan cadangan. Ganti `https://blogbaru.com` di contoh di bawah dengan alamat blog kalian.

## Cara 1: Pindahkan setiap halaman ke alamat yang sama di blog baru

Script ini mengambil *path* halaman yang sedang dibuka, lalu mengarahkannya ke path yang sama di blog baru. Jadi `bloglama.com/2018/03/artikel.html` akan diarahkan ke `blogbaru.com/2018/03/artikel.html`.

```html
<script>
  var path = window.location.pathname + window.location.search;
  window.location.replace('https://blogbaru.com' + path);
</script>
```

Tempelkan tepat setelah tag `<head>`. Di Blogger, buka **Theme → Edit HTML**. Di WordPress, letakkan di `header.php` tema (atau lewat plugin penyisip kode).

## Cara 2: Pindahkan hanya halaman utama

Script ini hanya mengalihkan pengunjung yang membuka halaman depan blog lama:

```html
<script>
  if (window.location.pathname === '/') {
    window.location.replace('https://blogbaru.com/');
  }
</script>
```

Tempelkan di antara `<head>` dan `</head>`.

## Cara 3: Meta refresh

Cara ini tidak butuh JavaScript:

```html
<meta http-equiv="refresh" content="5; url=https://blogbaru.com/">
```

Tempelkan di dalam `<head>`. Angka `5` adalah jeda dalam detik sebelum pengunjung dialihkan. Pakai `0` untuk langsung pindah. Kalau memakai jeda, sebaiknya tampilkan juga pesan dan tautan manual ke blog baru supaya pengunjung tidak bingung.

Semoga bermanfaat.
