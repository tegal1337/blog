---
title: OWASP Top 10 Series – A02 (Cryptographic Failures)
date: '2022-01-30T02:30:06+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /owasp-top-10-series-a02-cryptographic-failures/
author: Danang Avan Maulana
categories:
- Cryptography
- OWASP
tags:
- Cryptographic Failures
- Infosec
- OWASP Top 10
description: Penjelasan kategori A02:2021 Cryptographic Failures di OWASP Top 10, contoh skenario serangan seperti data tanpa enkripsi dan situs tanpa TLS, serta cara mitigasinya.
wp_id: 4084
cover:
  image: when-you-encrypt-the-meme-in-the-picture-file-normies-45916008.png
  alt: OWASP Top 10 Series – A02 (Cryptographic Failures)
  relative: true
authors:
- dalpan
---

Kali ini saya tidak menulis write-up bug bounty seperti artikel-artikel sebelumnya, tetapi membahas salah satu kategori kerentanan di **OWASP Top 10**, yaitu **A02:2021 Cryptographic Failures**.

**OWASP** (*Open Web Application Security Project*, sekarang bernama *Open Worldwide Application Security Project*) adalah organisasi nirlaba yang fokus pada keamanan aplikasi. OWASP menyediakan banyak sumber belajar tentang keamanan aplikasi web.

Salah satu prinsip OWASP adalah semua informasi dan materinya bisa diakses dengan mudah dan gratis, supaya siapa pun bisa meningkatkan keamanan aplikasinya. Materinya berupa dokumentasi, tools, video, dan forum.

Beberapa dokumen OWASP untuk membantu developer membangun aplikasi yang aman:

1. OWASP Developer Guide
2. OWASP Application Security Verification Standard (ASVS)
3. Security Knowledge Framework
4. OWASP Cheat Sheet Series
5. OWASP Top 10

Yang paling terkenal adalah **OWASP Top 10**, yaitu daftar kategori risiko keamanan yang paling kritis dan sering ditemukan di aplikasi web. Daftar ini menjadi panduan bagi developer dan tim keamanan tentang kelemahan apa saja yang perlu diprioritaskan.

![](mapping.png)

## A02:2021 Cryptographic Failures

Di OWASP Top 10 versi 2021, **Cryptographic Failures** berada di posisi kedua. Kategori ini sebelumnya bernama **Sensitive Data Exposure** (A3:2017). Namanya diganti karena OWASP ingin fokus pada **akar masalahnya**, bukan gejalanya. Logikanya:

> Jika data sensitif sampai terekspos, sering kali penyebabnya adalah kriptografi yang tidak diterapkan, atau diterapkan dengan salah.

Contoh kegagalan kriptografi yang masih sering ditemui:

- data dikirim tanpa TLS (HTTP biasa), atau memakai konfigurasi TLS yang lemah;
- password disimpan sebagai teks biasa, atau di-*hash* dengan algoritma cepat seperti MD5 atau SHA-1 tanpa *salt*;
- memakai algoritma enkripsi atau mode yang sudah usang (misalnya DES atau AES-ECB);
- kunci enkripsi ditulis langsung di kode sumber atau tidak pernah diganti;
- memakai pembangkit angka acak yang tidak aman untuk token atau kunci.

## Contoh skenario serangan

**Skenario 1: enkripsi database otomatis.** Sebuah aplikasi menyimpan nomor kartu kredit di database dengan fitur enkripsi otomatis milik database. Masalahnya, data itu juga otomatis didekripsi setiap kali diambil. Jika ada celah SQL injection, penyerang bisa mengambil nomor kartu kredit dalam bentuk teks yang terbaca.

![](Dumped-table.png)

**Skenario 2: situs tanpa TLS yang konsisten.** Sebuah situs tidak memakai TLS di semua halaman, atau memakai enkripsi yang lemah. Penyerang yang memantau lalu lintas jaringan (misalnya di Wi-Fi publik) bisa menurunkan koneksi dari HTTPS ke HTTP, mencegat request, dan mencuri cookie sesi pengguna. Cookie itu lalu dipakai untuk membajak sesi pengguna yang sedang login, sehingga penyerang bisa mengakses atau mengubah data pribadinya. Penyerang juga bisa mengubah data yang dikirim, misalnya rekening tujuan transfer.

![](password-sent-in-plain-text.jpg)

**Skenario 3: hash password yang lemah.** Database password menyimpan hash tanpa *salt* atau dengan algoritma cepat. Jika database bocor, penyerang bisa memecahkan banyak password dengan *rainbow table* atau GPU dalam waktu singkat.

## Mitigasi

- **Klasifikasikan data** yang diproses, disimpan, atau dikirim aplikasi, lalu tentukan mana yang sensitif.
- **Jangan simpan data sensitif jika tidak perlu.** Data yang tidak disimpan tidak bisa dicuri.
- **Enkripsi semua data sensitif** saat disimpan (*at rest*).
- **Gunakan TLS untuk semua halaman**, aktifkan HSTS, dan matikan protokol serta *cipher* yang usang.
- **Simpan password dengan fungsi hash khusus password** yang lambat dan memakai salt, seperti Argon2, bcrypt, atau scrypt.
- **Gunakan algoritma, protokol, dan kunci standar yang mutakhir**, serta kelola kunci dengan benar (tidak ditulis di kode, dirotasi secara berkala).
- **Matikan *caching*** untuk respons yang berisi data sensitif.

Daftar lengkapnya bisa dibaca di [halaman resmi OWASP](https://owasp.org/Top10/A02_2021-Cryptographic_Failures/#how-to-prevent).

## Referensi

- <https://owasp.org/Top10/A02_2021-Cryptographic_Failures/>
- <https://medium.com/@shivam_bathla/a02-2021-cryptographic-failures-d3bee4fd1494>
- [OWASP: Standar Keamanan Web App Dunia (dewaweb.com)](https://www.dewaweb.com/blog/owasp-standar-keamanan-web-app-dunia/)

Beberapa CWE yang termasuk kategori ini:

- CWE-261 Weak Encoding for Password
- CWE-296 Improper Following of a Certificate's Chain of Trust
- CWE-310 Cryptographic Issues
- CWE-319 Cleartext Transmission of Sensitive Information
- [Daftar lengkap](https://owasp.org/Top10/A02_2021-Cryptographic_Failures/#list-of-mapped-cwes)
