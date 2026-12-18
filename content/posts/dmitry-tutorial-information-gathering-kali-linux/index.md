---
title: Dmitry Tutorial – Information Gathering (Kali Linux)
date: '2020-11-26T06:42:00+07:00'
lastmod: '2021-02-03T19:27:20+07:00'
url: /dmitry-tutorial-information-gathering-kali-linux/
author: "Ali Akbar"
categories:
- Hacking
- Information Gathering
- Kali Linux
tags: []
description: Kali ini saya akan membahasa mengenai Dmitry, sebelum itu mari kita bahas dulu mengenai apa itu Dmitry? DMitry…
wp_id: 2639
cover:
  image: dmutry.png
  alt: Dmitry Tutorial – Information Gathering (Kali Linux)
  relative: true
authors:
- aliakbar1337
---

[![](dmutry.png)](dmutry.png)

Kali ini saya akan membahasa mengenai Dmitry, sebelum itu mari kita bahas dulu mengenai apa itu Dmitry?

DMitry (Deepmagic Information Gathering Tool) adalah Aplikasi Baris Perintah UNIX / (GNU) Linux yang dikodekan dalam bahasa C.

DMitry memiliki kemampuan untuk mengumpulkan informasi sebanyak mungkin tentang sebuah host. Fungsionalitas dasar dapat mengumpulkan kemungkinan subdomain, alamat email, informasi uptime, pemindaian port tcp, pencarian whois, dan banyak lagi. Informasi dikumpulkan dengan metode berikut:

- Lakukan pencarian whois
- Ambil kemungkinan data uptime, sistem dan data server
- Lakukan pencarian SubDomain pada host target
- Lakukan pencarian alamat E-Mail pada host target
- Lakukan TCP Portscan pada target host
- Program Modular yang memungkinkan modul yang ditentukan pengguna

okay langsung saja pada tutorialnya,disini saya menggunakan Kali Linux

jadi tools Dmitry sudah terinstall pada perangkat saya,jika teman teman belum menginstallnya silakan menginstall dengan github <https://github.com/jaygreig86/dmitry>

okay,sekarang saya anggap teman teman sudah menginstallnya

- Skarang kita buka dan ketikan perinta **dmitry** pada terminal untuk memanggil command nya

[![](Screenshot_2020-11-26_06-55-39.png)](Screenshot_2020-11-26_06-55-39.png)

- **root@lolic0d3 lolic0d3 → dmitry -i  host** Perintah ini digunakan untuk melakukan pencarian whois dari alamat IP suatu host, ini memberitahu kita bahwa jika kita tidak ada nama yang dmitry akan menemukan IP untuk kita.

perintah : **dmitry –i alamat host**

Contoh : **dmitry –i tegalsec.org**

[![](Screenshot_2020-11-26_07-02-16.png)](Screenshot_2020-11-26_07-02-16.png)

- **root@lolic0d3 lolic0d3 → dmitry -w host**Perintah ini digunakan untuk melakukan pencarian whois pada nama domain sebuah host.

perintah : **dmitry –w alamat host**

Contoh : **dmitry –w tegalsec.org**

[![](Screenshot_2020-11-26_07-06-10.png)](Screenshot_2020-11-26_07-06-10.png)

- **root@lolic0d3 lolic0d3 → dmitry -s host**Perintah ini digunakan untuk melakukan pencarian subdomain

perintah : **dmitry –s alamat host**

Contoh : **dmitry –s tegalsec.org**

[![](Screenshot_2020-11-26_07-10-16.png)](Screenshot_2020-11-26_07-10-16.png)

- **root@lolic0d3 lolic0d3 → dmitry -p host**Perintah ini digunakan untuk melakukan scan port TCP sebuah host.

perintah : **dmitry –p alamat host**

Contoh : **dmitry –p tegalsec.org**

[![](Screenshot_2020-11-26_07-14-46.png)](Screenshot_2020-11-26_07-14-46.png)

okay teman teman,mungkin sampai disini dulu saja tutorial tentang dmitry

dan untuk perintah lainnya bisa kalian coba dirumah,jika ada yang ingin ditanyakan bisa lewat kolom komentar dibawah yah 😀
