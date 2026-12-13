---
title: Shodan, Mesin Pencari Para Hacker yang Paling Mengerikan?
date: '2018-08-01T14:36:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /shodan-mesin-pencari-para-hacker-yang-paling-mengerikan/
author: Danang Avan Maulana
categories:
- News
tags: []
description: Apa itu Shodan, data apa yang dikumpulkannya, apa saja yang bisa dilakukan dengannya, dan kenapa mesin pencari perangkat internet ini sering disebut menakutkan.
wp_id: 2695
authors:
- dalpan
---

[![](Screenshot_2019-10-27-Shodan-70277a.png)](Screenshot_2019-10-27-Shodan-70277a.png)

**Shodan** adalah mesin pencari yang memungkinkan penggunanya menemukan perangkat tertentu yang terhubung ke internet, seperti webcam, router, server, dan sebagainya, dengan berbagai filter. Slogan di halaman utamanya berbunyi *"Shodan is the world's first search engine for internet-connected devices."*

Berbeda dengan mesin pencari pada umumnya (Google, Bing, Yahoo, dan lainnya) yang mengindeks isi halaman web, Shodan mengindeks **informasi layanan** yang dibuka sebuah perangkat ke internet: port yang terbuka, *banner* layanan, versi perangkat lunak, sertifikat TLS, dan sebagainya.

Shodan memindai banyak port, terutama web server (HTTP/HTTPS di port 80, 8080, 443, 8443), FTP (21), SSH (22), Telnet (23), SNMP (161), IMAP (993), SIP (5060), dan *Real Time Streaming Protocol* (RTSP, 554). RTSP inilah yang sering dipakai kamera CCTV dan webcam untuk *streaming* video. Kalau kameranya tidak dipasangi password, siapa pun bisa menontonnya.

Beberapa hal yang bisa dilakukan dengan Shodan:

- **Menjelajahi Internet of Things.** Menemukan berbagai macam perangkat yang terhubung ke internet, di mana pun lokasinya.
- **Melihat gambaran besar.** Situs web hanyalah sebagian kecil dari internet. Ada sistem kontrol industri, smart TV, perangkat rumah pintar, dan banyak lagi yang bisa ditemukan lewat Shodan.
- **Memantau keamanan jaringan.** Melacak perangkat di jaringan kita yang bisa diakses langsung dari internet, sehingga kita paham jejak digital (*attack surface*) organisasi sendiri.
- **Riset pasar.** Produsen bisa melihat seberapa banyak produknya terpasang dan di negara mana, berdasarkan data empiris.

Shodan memindai internet terus-menerus. Alasan Shodan terasa menakutkan bukan karena mesin pencarinya, melainkan karena masih banyak perangkat yang terhubung ke internet tanpa pengamanan yang layak: password bawaan tidak diganti, layanan yang seharusnya internal malah terbuka ke publik, dan perangkat lunak yang tidak pernah diperbarui.

Jadi, Shodan sendiri netral. Bagi tim keamanan, Shodan adalah alat untuk menemukan aset yang terlanjur terekspos sebelum orang lain menemukannya. Tapi mengakses perangkat milik orang lain yang ditemukan di Shodan tanpa izin tetap melanggar hukum.
