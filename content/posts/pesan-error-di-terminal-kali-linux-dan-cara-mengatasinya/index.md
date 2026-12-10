---
title: Pesan Error DI Terminal Kali Linux Dan Cara Mengatasinya
date: '2018-03-09T07:09:00+07:00'
lastmod: '2018-03-09T07:09:00+07:00'
url: /pesan-error-di-terminal-kali-linux-dan-cara-mengatasinya/
author: Danang Avan M
categories:
- Linux
tags: []
description: Malam para linux user.. Jika kalian membaca artikel ini mungkin kalian sedang mengalami masalah pada terminal kesayangan kalian,…
wp_id: 3970
authors:
- dalpan
---

Malam para linux user..  Jika kalian membaca artikel ini mungkin kalian sedang mengalami masalah pada terminal kesayangan kalian, bisa jadi muncul tulisan error pada saat ingin meng update dan upgrade repository kali linux yang kalian punya. Kali ini saya akan membahas berbagai pesan error yang sering terjadi di terminal dan cara mengatasinya.

[![](1_x1BE4941v8loKN3yPMMFQQ-c75130.png)](1_x1BE4941v8loKN3yPMMFQQ-3ca8e7.png)

- Pesan error **GPG Error Key**

Untuk mengatasinya kita bisa ketikan perintah di terminal :

*“gpg -keyserver pgpkeys.mit.edu -recv-key AAFF4A5B336064B5”* tanpa tanda petik.

Kemudian tulisakan peritah lagi :

*“gpg -a –export CCC158AFC1289A29 | sudo apt-key add -”* tanpa tanda petik juga.

Ganti huruf yang bertanda merah dengan key yang pertama kali error, kita ganti dengan key itu kemudian kita update dengan perintah *apt-get update*

- Pesan error **Sub-process /usr/bin/dpkg returned an error code (1)**

Untuk mengatasinya ketikan beberapa perintah dibawah ini secara berurutan di terminal :

*apt-get clean*

*apt-get autoclean*

*apt-get autoremove*

*apt-get -f install*

Jika perintah di atas masih error kita bisa coba dengan perintah,

*dpkg –configure -a*

Setelah itu kita tinggal upgrade dengan perintah *apt-get upgrade*

- Pesan error **The following signatures were invalid ED444XXXXXXX Kali Linux Repository**

Untuk cara mengatasinya kalian bisa ketikan di terminal dengan perintah :

*sudo wget -q -O – https://archive.kali.org/archive-key.asc | sudo apt-key add*

Kemudian update dan upgrade repository kalian dengan perintah *apt-get update && apt-get upgrade*

Mungkin itu saja yang bisa saya jelaskan. Jika ada salah-salah kata mohon di maafkan.

Sekian dari saya.
