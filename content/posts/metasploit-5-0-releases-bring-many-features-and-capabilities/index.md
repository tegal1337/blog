---
title: 'Metasploit 5.0 releases : bring many features and capabilities'
date: '2019-01-12T15:55:00+07:00'
lastmod: '2019-01-12T15:55:00+07:00'
url: /metasploit-5-0-releases-bring-many-features-and-capabilities/
author: Danang Avan M
categories:
- Exploit
- Hacking Tools
- Metasploit
- Tools
tags: []
description: Proyek Metasploit adalah proyek keamanan komputer yang menyediakan informasi tentang kerentanan keamanan dan bantuan dalam pengujian penetrasi dan…
wp_id: 2687
authors:
- dalpan
---

[![](metasploit-framework-tegal1337-5643a9.png)](metasploit-framework-tegal1337-5643a9.png)

Proyek Metasploit adalah proyek keamanan komputer yang menyediakan informasi tentang kerentanan keamanan dan bantuan dalam pengujian penetrasi dan pengembangan signature IDS. Metasploit adalah platform pengujian penetrasi yang memungkinkan kalian menemukan, mengeksploitasi, dan memvalidasi kerentanan. Platform ini mencakup Kerangka Metasploit dan mitra komersialnya, seperti Metasploit Pro.

> Metasploit Framework 5.0 telah dirilis!
>
> Metasploit 5.0 menghadirkan banyak fitur baru, termasuk basis data baru dan API otomatisasi, modul dan pustaka evasion, dukungan bahasa, peningkatan kinerja, dan kemudahan penggunaan.

Lihat pengumuman lebih detail [disini](https://blog.rapid7.com/2019/01/10/metasploit-framework-5-0-released/)

Berikut ini adalah high-lever overview dari fitur dan kemampuan Metasploit 5.0.

- Pengguna Metasploit sekarang dapat menjalankan database PostgreSQL dengan sendirinya sebagai layanan RESTful, yang memungkinkan beberapa konsol Metasploit dan alat eksternal untuk berinteraksi dengannya.
- Pemrosesan paralel basis data dan operasi msfconsole reguler meningkatkan kinerja dengan melepas beberapa operasi massal ke layanan basis data.
- API JSON-RPC memungkinkan pengguna untuk mengintegrasikan Metasploit dengan alat dan bahasa tambahan.
- Rilis ini menambahkan web service framework umum untuk mengekspos database dan API otomasi; kerangka kerja ini mendukung otentikasi tingkat lanjut dan operasi bersamaan. Baca lebih lanjut tentang cara mengatur dan menjalankan layanan baru ini disini.
- Menambahkan jenis modul dan pustaka evasion untuk memungkinkan pengguna menghasilkan muatan penghindaran tanpa harus menginstal alat eksternal. Baca penelitian yang mendukung modul penghindaran [disini.](https://www.rapid7.com/info/encapsulating-antivirus-av-evasion-techniques-in-metasploit-framework) Modul penghindaran pertama Rapid7 ada [disini.](https://github.com/rapid7/metasploit-framework/pull/10759)
- Fitur metashell memungkinkan pengguna untuk menjalankan pada background session dan berinteraksi dengan shell sessions tanpa perlu meningkatkan ke parameter sessions
- Modul eksternal menambahkan dukungan Metasploit untuk Python dan Go di samping Ruby.
- Modul apa pun dapat menargetkan beberapa host dengan menetapkan RHOSTS ke kisaran IP, atau dengan merujuk file host dengan file: // opsi. Metasploit sekarang memperlakukan RHOST dan RHOSTS sebagai opsi yang identik.
- Mekanisme pencarian yang diperbarui meningkatkan waktu mulai Famework dan menghilangkan ketergantungan basis data.

Cara Menginstall Metasploit 5.0 di Linux :

```
$ curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && 
chmod 755 msfinstall && 
./msfinstall
```
