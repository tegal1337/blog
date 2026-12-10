---
title: Tutorial Hexinject – Hexadecimal Packet Injector
date: '2021-03-05T13:36:43+07:00'
lastmod: '2021-03-05T13:36:43+07:00'
url: /tutorial-hexinject-hexadecimal-packet-injector/
author: Ali Akbar
categories:
- Hacking Tools
- Kali Linux
- Sniffing/Spoofing
- Tools
- Tutorial
- Wireless
tags: []
description: halo teman teman kali ini saya akan memberikan tutorial hexinject hmmmm,mungkin tools ini terdengar asing bagi kalian yah,tapi…
wp_id: 3028
cover:
  image: scrot_2021-03-06-42_601x607.png
  alt: Tutorial Hexinject – Hexadecimal Packet Injector
  relative: true
authors:
- aliakbar1337
---

halo teman teman kali ini saya akan memberikan tutorial hexinject

hmmmm,mungkin tools ini terdengar asing bagi kalian yah,tapi bagi pecinta network dan yang suka dengan sniff/spoof

mungkin tau tentang tools ini,oh ya seperti biasa akan saya jelaskan sedikit tentang fungsi dari tools ini

hexinject adalah tools untuk melakukan sniffing pada jaringan dan memiliki 2 format data yaitu hexadecimal dan raw

oh iya mungkin kalian bertanya,kalo formatnya hex kita susah dong buat baca log nya,issszzz tunggu dulu

nggak usah bingung teman teman,nanti akan saya jelaskan agar packet yang kita  sniff bisa kita baca seperti biasa

okay langsung aja kita ke tutorialnya,oh ya saya asumsikan teman teman udah install hexinject yah

nah pertama kita lihat dulu,kaya apasih bentuk hex itu

kurang lebih seperti ini teman teman

![](scrot_2021-03-06-46_583x108.png)

nah okay sekarang kalian sedikit paham kan tentang bentuk hex,jika kurang jelas silakan cari digoogle yah

okay sekarang kita buka toolsnya dengan mengetikan perintah

hexinject -h

![](scrot_2021-03-06-42_601x607.png)

nah diatas adalah perintah yang bisa digunakan pada hexinject

okay sekarang kita coba sniff jaringannya yah

oh ya saya pake sniff mode jika teman tema mau pake inject mode,silakan dicoba

disini saya menggunakan interface wifi(wlan0)

hexinject -s -i wlan0

![](scrot_2021-03-06-48_736x484.png)

nah kan paket diatas berupa hexdecimal ,skarang kita buat agar dia menampilkan karakter yang kita pahami

kita masukan perintah strings dibelakangnya,seperti ini

hexinject -s -i wlan0 | strings

![](scrot_2021-03-06-04_736x484.png)

![](scrot_2021-03-06-46_736x484.png)

nah jika teman teman hanya ingin mencari suatu host atau paket yang teman teman cari

bisa menambahkan perintah grep dibelakangnya dan juga kita menambahkan perintah -r untuk melakukan raw mode

hexinject -s -i wlan0 | strings | grep “Host:”

![](scrot_2021-03-06-54_630x146.png)

okay,cukup sekian dulu ya teman teman

kalo ada yang bingung dan ada yang mau ditanyakan silakan,tanyakan dikolom komentar
