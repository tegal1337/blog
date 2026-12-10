---
title: 'Cara Mengatasi Pesan Error E: Could not get lock /var/lib/dpkg/lock'
date: '2018-03-08T01:10:00+07:00'
lastmod: '2018-03-08T01:10:00+07:00'
url: /cara-mengatasi-pesan-error-e-could-not-get-lock-var-lib-dpkg-lock/
author: Danang Avan M
categories:
- Linux
tags: []
description: Selamat sore… kali ini saya akan menulis tentang pengalaman saya di dunia perlinux’an, yapss pesan error yang sering…
wp_id: 3973
authors:
- dalpan
---

Selamat sore… kali ini saya akan menulis tentang pengalaman saya di dunia perlinux’an, yapss pesan error yang sering terjadi di terminal, bagi kalangan user linux seperti kita yang masih baru problem ini cukup merepotkan bahkan kadang membuat kita bingung.

[![](Fix-Could-not-get-lock-Error-Ubuntu-c80536.png)](Fix-Could-not-get-lock-Error-Ubuntu-917f96.png)

Permasalahan yang saya akan bahas kali ini adalah pesan error **E: Could not get lock /var/lib/dpkg/lock**

Pesan error tersebut biasa muncul ketika kita akan menginstall sesuatu memalui terminal dengan pesan seperti ini :

**E: Could not get lock /var/lib/dpkg/lock – open (11: Resource temporarily unavailable)**

**E: Unable to lock the administration directory (/var/lib/dpkg/), is another process using it?**

Sebenarnya apa penyebabnya dan bagaimana solusinya?  
***“could not get lock”***  
***“unable to lock the administration directory”***  
Dari pesan eror tersebut dapat kita ketahui bahwa DPKG tidak dapat mengunci direktori untuk kemudian melakukan sesuatu.

***“is another process using it?”***  
Kemudian di akhir pesan eror ada pertanyaan, apakah ada proses lain yang menggunakannya (menggunakan **/var/lib/dpkg/)?** Menggunakan untuk apa?

Bagai mana cara memperbaikinya ? Sebenarnya sangat mudah, kita hanya perlu ketikan perintah di bawah ini di terminal ;

**$ *sudo rm /var/lib/dpkg/lock***

**$ *sudo rm /var/cache/apt/archives/lock***

Kemudian reboot komputer anda, setelah itu lakukan update dan upgrade dengan perintah :

**$ sudo apt-get update && apt-get upgrade**

Sampai disini seharusnya tidak ada masalah lagi, mungkin sampai disini mohon maaf jika ada salah-salah kata.

Please like and share.
