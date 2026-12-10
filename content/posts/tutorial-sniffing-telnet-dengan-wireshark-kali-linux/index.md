---
title: Tutorial Sniffing Telnet Dengan WireShark (Kali Linux)
date: '2020-11-27T17:44:00+07:00'
lastmod: '2021-02-03T19:27:06+07:00'
url: /tutorial-sniffing-telnet-dengan-wireshark-kali-linux/
author: Danang Avan M
categories:
- Information Gathering
- Kali Linux
tags: []
description: Okay teman teman kali ini saya akan memberikan tutorial bagaimana cara sniff telnet menggunakan WireShark sebelum itu apa…
wp_id: 2636
cover:
  image: telnet.jpg
  alt: Tutorial Sniffing Telnet Dengan WireShark (Kali Linux)
  relative: true
authors:
- dalpan
---

[![](telnet.jpg)](telnet.jpg)

Okay teman teman kali ini saya akan memberikan tutorial bagaimana cara sniff telnet menggunakan WireShark

sebelum itu apa sih telnet dan WireShark itu?

Telnet adalah protokol aplikasi yang digunakan di Internet atau jaringan area lokal untuk menyediakan fasilitas komunikasi berorientasi teks interaktif dua arah menggunakan koneksi terminal virtual.

Wireshark adalah program Network Protocol Analyzer alias penganalisa protokol jaringan yang lengkap. Program ini dapat merakam semua paket yang lewat serta menyeleksi dan menampilkan data tersebut sedetail mungkin

okay dan bagi temen temen  yang belum punya toolsnya bisa didownload diweb resminya yah  
tools ini gratis WireShark  
sekarang jika teman teman sudah menginstallnya langsung saja kita mulai tutorialnya  
langsung buka aja WireShark nya seperti gambar ini :

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.40.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.40.jpeg)

lalu setelah terbuka kalian pilih interface yang akan kalian gunakan, disini saya menggunakan wifi,jadi saya memakai interface wlan0 dan setelah terbuka otomatis WireShark akan melakukan scanning pada jaringan lalu kita langsung buka saja terminal dan kita asumsikan bahwa saya akan melakukan telnet keserver lain

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.52.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.19.52.jpeg)

nah setelah itu (korban) memasukan sandi dan kita buka WireShark dan lihat pada bagian traffic packet   
kita cari telnet dan klik kanan toucpad atau mouse kita lalu klik follow dan pilih bagian TPC Stream  
dan akan muncul seperti ini

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.20.01.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B10.20.01.jpeg)

nah untuk sandi telnet nya kelihatan kan dan kita telah berhasil melakukan sniffing pada telnet

sekian dulu untuk tutorial kali ini,jika kurang jelas bisa tanya dikolom kometar yah 😀
