---
title: Berikut Istilah-Istilah dalam Dunia Hacking yang Perlu Kamu Ketahui
date: '2018-12-14T06:55:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /berikut-istilah-istilah-dalam-dunia-hacking-yang-perlu-kamu-ketahui/
author: Danang Avan Maulana
categories:
- Backdoor
- Exploit
- Hacking
- SQL Injection
tags: []
description: Daftar istilah dasar dunia hacking dan keamanan siber beserta artinya, dari bug, patch, dan vulnerability sampai RFI, LFI, XSS, phishing, trojan, dan backdoor.
wp_id: 2690
authors:
- dalpan
---

Berikut istilah-istilah dasar dalam dunia hacking dan keamanan siber yang perlu kamu ketahui.

**1. Bug**
Kesalahan dalam program yang membuat sistem berperilaku tidak semestinya, misalnya error pada kondisi tertentu. Bug yang bisa dimanfaatkan untuk menyerang disebut kerentanan. Di aplikasi web, contohnya RFI, LFI, SQL injection, RCE, dan XSS.

**2. Patch**
Perbaikan untuk menutup bug atau kerentanan, biasanya dirilis dalam bentuk pembaruan perangkat lunak.

**3. Vulnerability (kerentanan)**
Kelemahan pada sistem yang bisa dimanfaatkan penyerang. Sistem yang memiliki kerentanan disebut *vulnerable* (rentan).

**4. Exploit**
Kode atau teknik untuk memanfaatkan sebuah kerentanan.

**5. RFI (Remote File Inclusion)**
Kerentanan yang membuat aplikasi memuat dan menjalankan file dari server lain milik penyerang, sehingga kode penyerang ikut dieksekusi di server korban.

**6. LFI (Local File Inclusion)**
Kerentanan yang membuat aplikasi memuat file yang sudah ada di server itu sendiri, misalnya file konfigurasi atau `/etc/passwd`, ke dalam halaman yang rentan.

**7. SQL Injection**
Serangan dengan menyisipkan perintah SQL lewat input aplikasi, sehingga penyerang bisa membaca, mengubah, atau menghapus isi database tanpa hak.

**8. DDoS (Distributed Denial of Service)**
Serangan yang membanjiri sebuah layanan dengan lalu lintas dari banyak sumber sekaligus, sehingga layanan menjadi lambat atau tidak bisa diakses.

**9. Shell**
Program antarmuka untuk memberi perintah ke sistem operasi, misalnya `bash` di Linux. Dalam konteks web hacking, *web shell* adalah script yang ditanam di server agar penyerang bisa menjalankan perintah lewat browser.

**10. Deface**
Mengubah tampilan halaman sebuah website secara paksa dan tanpa izin.

**11. Debugging**
Kegiatan mencari penyebab bug dalam program lalu memperbaikinya.

**12. XSS (Cross-Site Scripting)**
Kerentanan yang memungkinkan penyerang menyisipkan script (biasanya JavaScript) ke halaman web, yang kemudian dijalankan di browser pengguna lain.

**13. Phishing**
Upaya memancing korban menyerahkan informasi pribadi seperti username, password, PIN, nomor rekening, atau kode OTP, biasanya lewat pesan atau situs yang menyamar sebagai pihak tepercaya.

**14. Keylogger**
Perangkat keras atau perangkat lunak yang diam-diam merekam semua ketikan keyboard di komputer korban.

**15. Fake login**
Halaman login palsu yang meniru situs asli untuk mencuri username, password, dan data penting lain. Ini salah satu bentuk phishing yang paling umum.

**16. Fake process**
Proses yang namanya disamarkan agar terlihat seperti proses sistem, untuk mengelabui admin. Misalnya proses `./backdoor` diberi nama `/usr/sbin/httpd` sehingga terlihat normal saat dicek dengan `ps aux`.

**17. Malicious code / malware**
Kode atau program yang dibuat untuk tujuan jahat.

**18. Virus**
Malware yang menempel pada file lain (misalnya program) dan menyebar ketika file yang terinfeksi dijalankan.

**19. Worm**
Malware yang bisa menggandakan diri dan menyebar sendiri lewat jaringan, tanpa harus menempel pada file lain.

**20. Trojan**
Malware yang menyamar sebagai program yang berguna agar dipasang oleh korban, lalu diam-diam menjalankan aksi jahat seperti mencuri data atau membuka akses jarak jauh. Namanya diambil dari kisah kuda Troya dalam mitologi Yunani.

**21. Backdoor**
"Pintu belakang" yang ditanam penyerang di sistem yang sudah berhasil dibobol, supaya bisa masuk lagi kapan saja tanpa melewati autentikasi normal.
