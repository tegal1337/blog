---
title: Generate Fake Self-Signed SSL Certificate
date: '2021-03-16T16:07:26+07:00'
lastmod: '2021-03-16T16:07:26+07:00'
url: /generate-fake-self-signed-ssl-certificate/
author: Ali Akbar
categories:
- Information Gathering
- Tutorial
tags: []
description: halo temen temen kali ini gua bakal jelasin gimana sih cara generate ssl certificate oh ya sebelum itu…
wp_id: 3046
cover:
  image: scrot_2021-03-16-27_727x471.png
  alt: Generate Fake Self-Signed SSL Certificate
  relative: true
authors:
- aliakbar1337
---

halo temen temen kali ini gua bakal jelasin gimana sih cara generate ssl certificate

oh ya sebelum itu apa sh itu ssl certificate

***Public key certificate*** atau lebih dikenal dengan nama **Sertifikat digital** merupakan dokumen dalam bentuk elektronik yang digunakan untuk membuktikan kepemilikan sebuah perangkat menggunakan *public key*.

[Wikipedia](https://id.wikipedia.org/wiki/Sertifikat_digital)

okay pertama kita harus menginstall open ssl dulu

untuk caranya

untuk basis

**ubuntu/debian**

apt-get install openssl

**arch**

pacman -S openssl

dan untuk basis lainnya silakan cek digoogle yah,heheh

okay saya asumsikan kalian sudah menginstallnya

sekarang kita cek dulu versi opensslnya dengan perintah

openssl version

![](scrot_2021-03-16-47_453x96.png)

sekarang kita buat Private RSA key dahulu dengan perintah

openssl genrsa -out privkey.pem 2048

![](scrot_2021-03-16-55_562x177.png)

jika ingin menambahkan sandi bisa gunakan perintah

openssl genrsa -aes256 -out privkey1.pem 2048

![](scrot_2021-03-16-30_622x195.png)

dengan begini kalian dapat dengan mudah memasukan cipher seperti -aes256 atau -des3 dll saat membuat kunci RSA.

sekarang kita buat CSR Key dan ketikan perintah

openssl req -new -key privkey.pem -out signreq.csr

![](scrot_2021-03-16-50_733x441.png)

okay sekarang langkah terakhir

kita membuat Signature CSR Key

openssl x509 -req -days 365 -in signreq.csr -signkey privkey.pem -out certificate.pem

![](scrot_2021-03-16-03_707x167.png)

nah setelah selesai kita lihat detail certificate nya

openssl x509 -text -noout -in certificate.pem

![](scrot_2021-03-16-06_711x400.png)

oh iya,kalian juga bisa membuat certificate tanpa perlu membuat file CSR

openssl req -newkey rsa: 2048 -nodes -keyout privatekey.pem -x509 -days 36500 -out newcertificate.pem

![](scrot_2021-03-16-27_727x471.png)

okay selesai nah kita lihat file certificate yang telah kita buat tadi

![](scrot_2021-03-16-55_551x125.png)

okay sampai sini dulu aja yah,kalo ada yang mau ditanyakan silakan dikolom komentar dibawah
