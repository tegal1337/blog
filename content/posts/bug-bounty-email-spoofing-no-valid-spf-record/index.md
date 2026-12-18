---
title: '[BUG BOUNTY] Email Spoofing | No Valid SPF Record'
date: '2020-10-09T20:27:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /bug-bounty-email-spoofing-no-valid-spf-record/
author: Danang Avan Maulana
categories:
- Bug Bounty
- Tutorials
tags: []
description: Write-up bug bounty email spoofing akibat domain tanpa SPF record yang valid, cara mengeceknya, dampaknya, dan cara memperbaikinya dengan SPF, DKIM, dan DMARC.
wp_id: 2649
cover:
  image: email-2Bspoofing-2Btegal1337.jpg
  alt: '[BUG BOUNTY] Email Spoofing | No Valid SPF Record'
  relative: true
authors:
- dalpan
---

[![](email-2Bspoofing-2Btegal1337.jpg)](email-2Bspoofing-2Btegal1337.jpg)

Setelah lama tidak menulis, kali ini saya ingin berbagi salah satu celah yang saya temukan di sebuah layanan pembayaran elektronik di Indonesia.

## Celah apa yang saya temukan?

Awalnya saya melakukan *footprinting* dan *information gathering*, berharap menemukan sesuatu yang menarik. Yang saya dapat hanyalah sebuah file `i.php` yang menampilkan konfigurasi PHP server tersebut (`phpinfo()`). Kalau dilaporkan, temuan seperti ini biasanya hanya dianggap *information disclosure* dengan dampak rendah. Saya sempat berhenti di situ, sampai seorang teman memberikan referensi tentang **email spoofing**.

## Apa itu email spoofing?

**Email spoofing** adalah pemalsuan alamat pengirim pada header email, sehingga email terlihat seolah-olah dikirim dari alamat yang sah. Teknik ini umumnya dipakai untuk spam, phishing, atau penipuan, misalnya email yang seolah-olah dikirim oleh bank atau layanan pembayaran.

## Kenapa email spoofing bisa terjadi?

Protokol email (SMTP) pada dasarnya tidak memverifikasi siapa pengirimnya. Karena itu, domain perlu memasang mekanisme autentikasi email. Salah satunya **SPF (Sender Policy Framework)**.

SPF adalah record DNS bertipe TXT yang berisi daftar server (alamat IP atau layanan) yang diizinkan mengirim email atas nama sebuah domain. Server penerima bisa mengecek apakah email yang diterima benar-benar dikirim dari server yang diizinkan.

Dari sini saya tahu harus melanjutkan ke mana: mengecek apakah domain target punya SPF record yang valid.

## Proof of concept

1. Cek SPF domain lewat <https://www.kitterman.com/spf/validate.html> atau dengan perintah `dig TXT redacted.com`. Domain yang rentan akan menunjukkan hasil seperti ini:

   ```text
   SPF record lookup and validation for: redacted.com

   SPF records are published in DNS as TXT records.

   The TXT records found for your domain are:

   No valid SPF record found.
   ```

2. Kirim email uji dengan layanan *fake mailer* seperti [emkei.cz](https://emkei.cz/), memakai alamat di domain target sebagai pengirim, misalnya `superadmin@redacted.com`.

3. Kirim **hanya ke alamat email milik sendiri**.

4. Jika email tersebut masuk ke kotak masuk (bukan ditolak atau masuk spam), domain itu terbukti bisa dipalsukan.

## Apa dampaknya?

Penyerang bisa mengirim email yang tampak berasal dari domain resmi perusahaan, misalnya dari alamat admin atau layanan pelanggan, ke pengguna mereka. Untuk layanan pembayaran, ini bisa dimanfaatkan untuk phishing yang sangat meyakinkan, seperti meminta OTP atau mengarahkan korban ke halaman login palsu.

## Bagaimana cara memperbaikinya?

1. **Tambahkan SPF record** di setiap domain, termasuk domain yang tidak dipakai untuk mengirim email. Contoh:

   ```text
   v=spf1 include:_spf.google.com -all
   ```

   Untuk domain yang sama sekali tidak mengirim email: `v=spf1 -all`.

2. **Pilih mekanisme `all` yang tepat:**

   - `+all` (Pass): semua server boleh mengirim. Jangan dipakai, karena sama saja dengan tidak memakai SPF.
   - `-all` (Fail): email dari server yang tidak terdaftar harus ditolak.
   - `~all` (SoftFail): email dari server yang tidak terdaftar tetap diterima tapi ditandai mencurigakan.
   - `?all` (Neutral): tidak ada kebijakan.

3. **Pasang DKIM dan DMARC.** SPF saja tidak cukup, karena SPF hanya memeriksa alamat pengirim di *envelope*, bukan alamat "From" yang terlihat oleh pengguna. **DMARC** yang memastikan alamat "From" sejalan dengan hasil SPF atau DKIM, dan menentukan apa yang harus dilakukan server penerima jika gagal. Contoh kebijakan yang ketat:

   ```text
   _dmarc.redacted.com  TXT  "v=DMARC1; p=reject; adkim=s; aspf=s"
   ```

4. Perhatikan batas **10 DNS lookup** pada SPF. Terlalu banyak `include:` bisa membuat SPF error (*PermError*) dan dianggap tidak valid.

Itulah sedikit penjelasan dari write-up bug bounty saya.

## Timeline laporan

- 13/06/2020: kerentanan dilaporkan.
- 14/06/2020: tim REDACTED meminta identitas saya.
- 14/06/2020: laporan di-*triage*.
- 08/09/2020: saya menanyakan perkembangan laporan.
- 11/09/2020: diperbaiki (*resolved*).
- 23/09/2020: bounty diberikan.

Referensi:

- [How To Use an SPF Record to Prevent Spoofing & Improve E-mail Reliability](https://www.digitalocean.com/community/tutorials/how-to-use-an-spf-record-to-prevent-spoofing-improve-e-mail-reliability)
- [HackerOne Report #629087: No Valid SPF Records](https://hackerone.com/reports/629087)
