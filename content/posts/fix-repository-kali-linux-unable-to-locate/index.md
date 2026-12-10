---
title: Fix Repository Kali Linux (Unable to locate)
date: '2018-04-26T09:21:00+07:00'
lastmod: '2022-01-16T07:47:25+07:00'
url: /fix-repository-kali-linux-unable-to-locate/
author: Danang Avan M
categories:
- Linux
- Tutorial
tags: []
description: Salam.. kali ini saya mau share tentang cara mengatasi error atau muncul tulisan Unable to locate packages pada…
wp_id: 3949
cover:
  image: download-2B-25281-2529.jpeg
  alt: Fix Repository Kali Linux (Unable to locate)
  relative: true
authors:
- dalpan
---

[![](download-2B-25281-2529.jpeg)](download-2B-25281-2529.jpeg)

Salam.. kali ini saya mau share tentang cara mengatasi error atau muncul tulisan Unable to locate packages pada saat ingin menginstall sesuatu melalui terminal linux, banyak yang mengeluhkan tentang hal ini

[![](hehehhe.jpg)](hehehhe.jpg)

Ok langsung saja cara mengatasinya… buka terminal kalian kemudian ketikan perintah

**leafped /etc/apt/sources.list**

Nahh maka otomatis leafped terbuka… delete semua tulisan yang ada, tenang aman kok.. kemudian pastekan sources ini di leafped tadi.

**deb http://http.kali.org/kali kali-rolling main contrib non-free  
## For source package access, uncomment the following line  
## deb-src http://http.kali.org/kali kali-rolling main contrib non-free**

Jika sudah kemudian save dan close leafped nya.

Buka terminal baru kemudian ketikan perintah

**apt-get update**

tunggu sampai proses update selesai.

Nahh sekarang coba install tool yang kalian yang sebelumnya tidak bisa.

Sekian.

if you like monggo dishare 🙂
