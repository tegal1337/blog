---
title: 'Writeup Redmask CTF Chall: OSINT (A way to move on)'
date: '2020-12-04T18:00:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /writeup-redmask-ctf-chall-osint-a-way-to-move-on/
author: Danang Avan Maulana
categories:
- CTF
- OSINT
tags: []
description: Writeup tantangan OSINT "A way to move on" di Redmask CTF, menelusuri akun Twitter, website, DNS, Gravatar, sampai akun Pixiv untuk menemukan flag.
wp_id: 2633
cover:
  image: Screenshot-2Bfrom-2B2021-01-20-2B23-17-21.png
  alt: 'Writeup Redmask CTF Chall: OSINT (A way to move on)'
  relative: true
authors:
- dalpan
---

[![](Screenshot-from-2021-01-20-23-17-21-12beed.png)](Screenshot-from-2021-01-20-23-17-21-9e230c.png)

Ini adalah writeup tantangan **OSINT** (*Open Source Intelligence*) berjudul **A way to move on** di Redmask CTF.

Pada soal, kita diberi sebuah akun Twitter, <https://twitter.com/ayapi_tweet>. Di bio akun tersebut terdapat tautan ke website `bajigur.tech` dengan tampilan seperti berikut:

[![](Screenshot-from-2021-01-20-23-30-03-5529d0.png)](Screenshot-from-2021-01-20-23-30-03-f69aa4.png)

Kami lalu menggali informasi di website tersebut lewat menu blog. Setelah memahami isinya, kami menemukan petunjuk bahwa akun pengguna di website ini terhubung dengan **Gravatar**.

[![](Screenshot-from-2021-01-20-23-33-28-fce590.png)](Screenshot-from-2021-01-20-23-33-28-9a9658.png)

Selanjutnya kami memeriksa record DNS website tersebut dengan `dig`:

[![](Screenshot-from-2021-01-20-23-37-51-12a5b2.png)](Screenshot-from-2021-01-20-23-37-51-9549b7.png)

Dari hasil `dig`, terlihat domain tersebut mengarah ke GitHub Pages milik pengguna `ayapi4234` (`ayapi4234.github.io`). Kami menebak alamat email-nya adalah `ayapi4234@gmail.com`, lalu mengeceknya di <https://en.gravatar.com/site/check/>. Hasilnya, email tersebut terdaftar di Gravatar dan kami mendapat *hash* email-nya.

[![](Screenshot-from-2021-01-20-23-45-07-3a5a2e.png)](Screenshot-from-2021-01-20-23-45-07-1fd420.png)

Gravatar memakai hash email sebagai alamat profil. Saat hash tersebut kami masukkan ke URL Gravatar, kami diarahkan ke profil yang berisi tautan ke akun Pixiv (<https://www.pixiv.net/en/users/62252750>).

Di akun Pixiv tersebut ada sebuah gambar yang berisi flag:

```text
redmask{starting_now_im_going_to_live_as_ayapi}
```

**Pelajaran dari soal ini:** satu username yang dipakai berulang di banyak layanan (Twitter, GitHub, Gmail, Gravatar, Pixiv) bisa dirangkai menjadi profil lengkap seseorang. Inilah yang dimanfaatkan dalam OSINT, dan alasan kenapa sebaiknya kita tidak memakai username yang sama di semua akun.

> **Catatan pembaruan:** website `bajigur.tech` yang dipakai di soal ini sudah tidak aktif.

Video penjelasannya bisa dilihat di YouTube: <https://www.youtube.com/watch?v=KXQ3z7BQPLQ>
