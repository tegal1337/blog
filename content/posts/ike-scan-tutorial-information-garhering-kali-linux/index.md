---
title: Ike-Scan Tutorial – Information garhering (Kali Linux)
date: '2020-11-26T08:52:00+07:00'
lastmod: '2021-02-03T19:27:12+07:00'
url: /ike-scan-tutorial-information-garhering-kali-linux/
author: "Ali Akbar"
categories:
- Hacking
- Information Gathering
- Kali Linux
tags: []
description: Halo teman teman,pada postingan kali ini saya akan memberikan tutorial cara menggunakan Ike-Scan sebelum itu akan saya jelaskan…
wp_id: 2638
cover:
  image: itscane-2Btegal1337.png
  alt: Ike-Scan Tutorial – Information garhering (Kali Linux)
  relative: true
authors:
- aliakbar1337
---

[![](itscane-2Btegal1337.png)](itscane-2Btegal1337.png)

Halo teman teman,pada postingan kali ini saya akan memberikan tutorial cara menggunakan Ike-Scan

sebelum itu akan saya jelaskan sedikit tentang apa itu Ike Scan?

Ike Scan bukanlah alat yang begitu populer dikalangan umum, tetapi populer di kalangan pengguna pro dan pentester.tools ini tersedia untuk Windows dan Linux. Ini adalah proyek sumber terbuka yang tersedia secara gratis di internet. Teman teman juga dapat memodifikasi dan mengembangkannya di bawah lisensi GPL.

IKE (Internet Key Exchange) Scan digunakan untuk menemukan host IKE dan juga mengambil sidik jarinya menggunakan pola backoff transmisi ulang. IKE Scan menemukan host yang dijalankan oleh IKE . Pemindaian IKE mengirimkan permintaan ke IKE dan menunjukkan host yang menanggapi permintaan dari IKE.

Hal ini juga dilakukan Fingerprinting yang berarti menentukan pelaksanaan digunakan oleh host IKE. Ada beberapa cara untuk melakukan ini tetapi terutama menggunakan pola backoff transmisi ulang.

Bagaimana Menggunakan IKE Scan?

Jalankan Kali Linux Teman teman jika kalian sudah menginstalllnya , buka terminal dan ketik ike-scan -h, dan tekan enter

lalu akan muncul tampilan seperti dibawah ini

[![](image-2.png)](image-2.png)

lalu teman teman dapat melakukan scanning host pada target dengan menggunakan perintah ike-scan 127.0.0.1  nah pada alamat host ini silakan teman teman isikan host yang ingin discan

Dan untuk menentukan semua host bersama dalam jaringan tertentu menggunakan format IP jaringan / bit (mis .: 192.168.49.2/24). Ini akan memindai semua host dari jaringan tertentu.

Untuk memindai host dalam kisaran target, gunakan format IPstart- IPend (192.168.49.2-192.168.49.133)

Teman teman juga dapat menggunakan perintah –file untuk menentukan file di mana semua host disimpan.

okay saya akan contohkan pada perangkan yang menggunakan server IKE

disini saya menggunakan [shodan](https://www.shodan.io/) untuk mencari servernya

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B08.51.16.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B08.51.16.jpeg)

langsung saja,kita gunakan alamat ip yang paling atas sebagai contohnya

lalu kita pindai dengan perintah ike-scan 67.80.243.80   lalu akan muncul tentang info server IKE target kita

[![](WhatsApp-2BImage-2B2020-11-27-2Bat-2B08.51.28.jpeg)](WhatsApp-2BImage-2B2020-11-27-2Bat-2B08.51.28.jpeg)

nah sudah terlihat hasil untuk info server IKE yang mereka gunakan,untuk lebih spesifik lagi bisa gunakan ike-scan -h dan gunakan perintah lainnya untuk melalukan scanning pada target

maaf bila postingan ini kurang jelas,jika ada yang ingin ditanyakan bisa tulis dikolom komentar dibawah 😀
