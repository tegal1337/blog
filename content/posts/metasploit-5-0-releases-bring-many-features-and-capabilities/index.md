---
title: 'Metasploit 5.0 Rilis: Bawa Banyak Fitur dan Kemampuan Baru'
date: '2019-01-12T15:55:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /metasploit-5-0-releases-bring-many-features-and-capabilities/
author: Danang Avan Maulana
categories:
- Exploit
- Hacking Tools
- Metasploit
- Tools
tags: []
description: Ringkasan fitur baru Metasploit Framework 5.0, dari database sebagai layanan RESTful, API JSON-RPC, modul evasion, sampai dukungan modul Python dan Go, plus cara instalnya.
wp_id: 2687
authors:
- dalpan
---

[![](metasploit-framework-tegal1337-5643a9.png)](metasploit-framework-tegal1337-5643a9.png)

Proyek Metasploit adalah proyek keamanan komputer yang menyediakan informasi tentang kerentanan dan membantu pengujian penetrasi serta pengembangan *signature* IDS. Metasploit adalah platform untuk menemukan, mengeksploitasi, dan memvalidasi kerentanan. Platform ini terdiri dari **Metasploit Framework** yang open source dan versi komersialnya, **Metasploit Pro**, yang dikembangkan oleh Rapid7.

> Metasploit Framework 5.0 telah dirilis!
>
> Metasploit 5.0 menghadirkan banyak fitur baru, termasuk database dan API otomatisasi yang baru, modul dan pustaka *evasion*, dukungan bahasa tambahan, peningkatan kinerja, dan kemudahan penggunaan.

Pengumuman lengkapnya bisa dibaca di [blog Rapid7](https://blog.rapid7.com/2019/01/10/metasploit-framework-5-0-released/).

Berikut gambaran umum fitur dan kemampuan Metasploit 5.0:

- **Database sebagai layanan.** Database PostgreSQL kini bisa dijalankan sebagai layanan RESTful tersendiri, sehingga beberapa `msfconsole` dan tool eksternal bisa memakainya bersama.
- **Kinerja lebih baik.** Sebagian operasi massal dipindahkan ke layanan database dan dijalankan paralel dengan operasi `msfconsole` biasa.
- **API JSON-RPC** untuk mengintegrasikan Metasploit dengan tool dan bahasa lain.
- **Web service framework** untuk mengekspos database dan API otomatisasi, lengkap dengan autentikasi dan dukungan operasi bersamaan.
- **Modul dan pustaka evasion** untuk membuat payload yang menghindari deteksi antivirus tanpa perlu tool eksternal. Modul evasion pertamanya bisa dilihat di [pull request ini](https://github.com/rapid7/metasploit-framework/pull/10759).
- **Metashell**, yang memungkinkan sesi shell dijalankan di *background* dan diakses kembali tanpa harus meng-*upgrade* ke sesi Meterpreter.
- **Modul eksternal** kini bisa ditulis dalam Python dan Go, selain Ruby.
- **Banyak target sekaligus.** Modul apa pun bisa menargetkan banyak host dengan mengisi `RHOSTS` berupa rentang IP atau file daftar host dengan format `file://`. Opsi `RHOST` dan `RHOSTS` kini diperlakukan sama.
- **Pencarian modul yang diperbarui** mempercepat waktu mulai framework dan tidak lagi bergantung pada database.

## Cara menginstal di Linux

```bash
curl https://raw.githubusercontent.com/rapid7/metasploit-omnibus/master/config/templates/metasploit-framework-wrappers/msfupdate.erb > msfinstall && \
chmod 755 msfinstall && \
./msfinstall
```

Di Kali Linux, Metasploit sudah tersedia di repository dan cukup diperbarui lewat `sudo apt update && sudo apt install metasploit-framework`.

> **Catatan pembaruan:** Metasploit 5 sudah lama digantikan oleh versi 6 dan seterusnya. Script instalasi di atas akan memasang versi terbaru, bukan versi 5.
