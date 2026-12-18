---
title: 'Pentingnya Membangun Kesadaran Keamanan Nasabah Bank'
date: '2022-09-06T04:18:28+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /pentingnya-membangun-kesadaran-keamanan-nasabah-bank/
author: Danang Avan Maulana
categories:
- Infosec
- Security Awareness
tags:
- '#NasabahBijak'
- Databreach
- Infosec
- Security Awareness
description: 'Kenali modus kejahatan siber yang menyasar nasabah bank, yaitu phishing, malware, email spoofing, dan akun media sosial palsu, serta cara menghindarinya.'
wp_id: 4227
cover:
  image: Security-Awareness.png
  alt: Pentingnya Membangun Kesadaran Keamanan Nasabah Bank
  relative: true
authors:
- dalpan
---

Belakangan ini kejahatan siber seperti penipuan online dan kebocoran data (*data breach*) makin sering terjadi. Korbannya datang dari semua kalangan. Lantas, apa yang bisa kita lakukan agar terhindar dari **serangan siber**?

Perusahaan, termasuk bank, sudah melakukan banyak upaya untuk menangkal serangan siber. Salah satunya **penyuluhan digital**, yaitu edukasi keamanan yang disampaikan ke nasabah lewat kanal online tanpa perlu tatap muka. Tapi itu saja tidak cukup. Sebagai orang awam, kita sering langsung menyimpulkan bahwa setiap kebocoran data atau pembobolan rekening pasti berasal dari celah di aplikasi atau sistem bank.

Sistem yang aman memang butuh orang yang paham keamanan sejak tahap pengembangan, serta proses yang baik saat teknologi itu dikelola. Namun tidak semua kejahatan siber terjadi karena sistem bank yang lemah. Banyak kasus justru terjadi karena nasabah lengah atau belum teredukasi tentang modus kejahatan siber.

Sebelum lanjut, kita pahami dulu apa itu **kejahatan siber**.

## Apa Itu Kejahatan Siber

Kejahatan tidak hanya terjadi di dunia nyata, tetapi juga di dunia maya. Kejahatan di dunia maya inilah yang disebut kejahatan siber atau *cybercrime*, yaitu kejahatan yang memakai komputer dan internet sebagai sarana untuk merugikan pihak lain.

Seiring bertambahnya pengguna internet, kasus kejahatan siber pun ikut bertambah. Bentuknya beragam: pencurian data pribadi, penipuan yang mengatasnamakan orang lain di media sosial, hingga pembobolan rekening. Pelakunya juga sulit dilacak, sehingga pencegahan dari sisi pengguna menjadi sangat penting.

## Contoh Kejahatan Siber

Beragamnya bentuk kejahatan siber seharusnya membuat setiap pengguna internet waspada. Penyalahgunaan data pribadi tidak hanya merugikan diri sendiri, tapi juga orang lain. Sebagai bahan pelajaran, kita bisa melihat rentetan kasus kebocoran data yang ramai dibicarakan saat tulisan ini dibuat, yang diklaim oleh hacker dengan nama samaran “Bjorka”. Menurut saya, banyak klaimnya berlebihan, tapi kasus ini berhasil menarik perhatian publik.

Saya tidak akan membahas motifnya. Yang lebih relevan dengan judul tulisan ini adalah teknik apa saja yang biasa dipakai *threat actor* untuk mencuri data dan uang nasabah, supaya kita lebih waspada.

### 1. Phishing dan social engineering

Phishing adalah kejahatan siber yang menipu korban agar menyerahkan data penting, seperti nomor identitas, password akun, PIN, atau kode OTP. Data itu lalu dipakai pelaku untuk menguras rekening atau mengambil alih akun korban.

![](1.png)

*Skenario serangan phishing dan social engineering untuk mencuri uang dari rekening nasabah bank*

Phishing bisa datang lewat email, SMS, WhatsApp, hingga media sosial. Misalnya, pelaku mengirim pesan berisi link ke website palsu yang mirip website bank. Begitu korban memasukkan data login atau OTP di sana, data itu langsung jatuh ke tangan pelaku.

### 2. Malware

Istilah [malware](/apa-itu-malware-dan-bagaimana-sejarah-panjangnya/) berasal dari gabungan *malicious* (jahat) dan *software* (perangkat lunak). Malware adalah perangkat lunak yang dirancang untuk merugikan pemilik perangkat. Ada malware yang bisa menyebar sendiri, ada juga yang harus dipasang korban, misalnya lewat file APK palsu. Dampaknya beragam, dari sekadar memata-matai aktivitas, mencuri SMS dan OTP, sampai mengunci perangkat demi tebusan.

![](Malware.png)

*Skema serangan malware*

Kerugian nasabah akibat malware bisa sangat besar. Contohnya bisa dibaca di [laporan CNN Indonesia tentang malware pencuri uang](https://www.cnnindonesia.com/teknologi/20150414114713-185-46490/kerugian-akibat-malware-pencuri-uang-rp-130-miliar-sebulan).

### 3. Email spoofing

*Email spoofing* adalah pemalsuan alamat pengirim email. Pelaku cukup memakai server SMTP sendiri atau layanan *fake mailer*, lalu mengisi header seperti `From`, `Reply-To`, dan `Return-Path` sesuka hati. Jika domain yang dipalsukan tidak dilindungi SPF, DKIM, dan DMARC dengan benar, email palsu itu bisa masuk ke kotak masuk korban dan terlihat seperti email resmi.

![](Tosca-Modern-Marketing-Steps-Mind-Map.png)

*Contoh serangan email spoofing yang mengatasnamakan bank*

Dalam Bugcrowd VRT, masalah ini masuk kategori “Server Security Misconfiguration > Mail Server Misconfiguration > No Spoofing Protection on Email Domain”, yaitu ketika record SPF atau DMARC domain tidak ada atau terlalu longgar.

**Baca juga:**

- [Apa itu phishing? Bagaimana cara menghindarinya?](/apa-itu-phishing-bagaimana-cara-menghindarinya/)
- [Cara menghindari serangan social engineering](/cara-menghindari-serangan-social-engineering/)
- [Cyber-Security-Awareness-by-Tegal1337.pptx (live.com)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fblog.tegalsec.org%2Fwp-content%2Fuploads%2F2021%2F10%2FCyber-Security-Awareness-by-Tegal1337.pptx&wdOrigin=BROWSELINK)

Dengan email palsu atas nama bank, penyerang bisa melakukan phishing dan penipuan lain. Akibatnya bukan hanya reputasi bank yang rusak, tapi juga rekening nasabah yang terkuras.

### 4. Akun media sosial palsu

Pemalsuan akun media sosial juga sering terjadi. Yang biasa dipalsukan adalah akun public figure dan akun resmi perusahaan, termasuk bank, karena akun-akun itu mudah dipercaya banyak orang.

![](2.png)

*Contoh pengumuman palsu dari pelaku yang mengatasnamakan bank*

Akun palsu ini meniru akun asli semirip mungkin. Sasarannya nasabah yang belum waspada: mereka diminta mentransfer uang, atau diarahkan ke website phishing yang meminta username, email, password, nomor ponsel, hingga kode OTP. Ingat, bank tidak pernah meminta password, PIN, atau OTP lewat chat, telepon, maupun media sosial. Selalu cek akun resmi bank lewat website atau aplikasi resminya.

## Kesimpulan

Pembobolan rekening nasabah tidak selalu terjadi karena sistem bank yang lemah. Sering kali penyebabnya adalah pengguna yang lengah dan belum menyadari banyaknya bahaya di internet.

Teknik di atas hanyalah sebagian dari cara *threat actor* mencuri data dan uang korban. Semoga tulisan ini bermanfaat sebagai edukasi agar kita semua lebih waspada terhadap kejahatan siber dan menjadi **#NasabahBijak**.
