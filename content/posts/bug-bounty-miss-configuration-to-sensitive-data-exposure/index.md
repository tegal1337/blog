---
title: '[BUG BOUNTY] Security Misconfiguration to Sensitive Data Exposure'
date: '2021-10-17T02:27:50+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /bug-bounty-miss-configuration-to-sensitive-data-exposure/
author: Danang Avan Maulana
categories:
- Bug Bounty
tags:
- Bug Bounty
- Infosec
- Security Misconfiguration
- Sensitive Data Exposure
description: Write-up bug bounty tentang mode debug Laravel yang aktif di sebuah subdomain, sehingga membocorkan kredensial, termasuk AWS key yang memberi akses tulis ke S3 bucket.
wp_id: 3695
cover:
  image: sesitive-data-exposure-tegalsec.png
  alt: '[BUG BOUNTY] Security Misconfiguration to Sensitive Data Exposure'
  relative: true
authors:
- dalpan
---

Halo semua. Sudah lama tidak menulis. Kali ini saya ingin berbagi hasil bug bounty hunting yang saya lakukan di waktu senggang. Celah yang saya temukan berjudul **Security Misconfiguration to Sensitive Data Exposure** pada sebuah website yang saya samarkan menjadi `redacted.com`, yaitu sebuah layanan pemesanan tiket dan penginapan online.

### Ringkasan

*Security misconfiguration* terjadi karena kesalahan konfigurasi. Biasanya akibat kelalaian (*human error*) pengembang atau admin, misalnya karena kurang memahami dokumentasi sistem yang dipakai.

**Data sensitif** adalah informasi yang harus dilindungi, seperti password, alamat, nomor identitas, nomor kartu kredit, informasi bank, rekam medis, kunci API, dan kredensial server. **Data exposure** adalah kondisi ketika data tersebut tidak dilindungi dengan baik sehingga bisa dilihat atau dicuri penyerang.

### Proof of concept

Seperti bug hunter pada umumnya, tahap pertama adalah *reconnaissance* (pengumpulan informasi). Di tahap ini saya mencari subdomain milik target.

Contoh *one-liner* pencarian subdomain dengan layanan pihak ketiga:

```bash
curl -s "https://subbuster.cyberxplore.com/api/find?domain=redacted.com" | grep -Po "(([\w.-]*)\.([\w]*)\.([A-z]))\w+"
```

![](carbon-e1634459431542.png)

Saat ini, tool seperti `subfinder` atau `amass` lebih umum dipakai untuk keperluan yang sama.

Ada banyak subdomain yang ditemukan. Setelah dicek satu per satu, ada satu subdomain yang menarik: saat diakses, ia menampilkan halaman error lengkap. Dari tampilannya, saya tahu halaman ini muncul karena aplikasi Laravel berjalan dengan mode debug aktif (`APP_DEBUG=true`).

![](laravel-debug-true-bug-bounty.png)

Halaman debug Laravel menampilkan banyak variabel lingkungan (*environment variables*), termasuk kredensial yang dipakai aplikasi. Salah satunya adalah kredensial AWS.

### Menguji kredensial AWS S3

Website ini memakai Amazon S3 untuk menyimpan banyak kontennya. Saya ingin memastikan apakah *AWS access key* yang bocor masih valid.

Untuk itu, pasang AWS CLI terlebih dahulu:

```bash
pip install awscli
```

Lalu konfigurasikan dengan kredensial yang ditemukan, dan coba lihat daftar bucket:

![](aws-s3-bucket-tegalsec.png)

Kredensial tersebut valid, dan ada banyak bucket yang bisa diakses. Untuk membuktikan dampaknya, saya mengunggah satu file teks berisi tulisan uji ke salah satu bucket:

```bash
aws s3 cp test.txt s3://payment.redacted.com/test.txt
upload: ./test.txt to s3://payment.redacted.com/test.txt
```

![](pwnd.png)

File tersebut bisa diakses publik lewat:

```text
http://payment.redacted.com/test.txt
http://payment.redacted.com.s3.amazonaws.com/test.txt
```

Artinya, kredensial yang bocor memberi akses **tulis** ke bucket yang menyajikan konten website.

Saya sengaja hanya mengunggah satu file teks yang tidak berbahaya, tidak mengubah atau menghapus file lain, dan tidak mengunduh data pengguna. Dalam bug bounty, gunakan kredensial yang bocor seminimal mungkin, cukup untuk membuktikan validitas dan dampaknya. Banyak program bahkan melarang penggunaan kredensial yang ditemukan, jadi selalu baca aturan programnya.

### Dampak

Penyerang bisa memanfaatkan kredensial ini untuk mencuri data, mengubah atau menghapus file, menyisipkan file berbahaya (misalnya script yang dimuat oleh website), hingga merusak reputasi perusahaan.

### Rekomendasi perbaikan

1. **Matikan mode debug** di production dengan `APP_DEBUG=false`. Ini sederhana, tapi sering terlewat dan dampaknya bisa fatal.
2. **Segera ganti (*rotate*) semua kredensial** yang pernah tampil di halaman debug, termasuk AWS key, password database, dan `APP_KEY`. Mematikan debug saja tidak cukup, karena kredensial yang sudah bocor tetap bisa dipakai.
3. **Terapkan prinsip *least privilege*** pada IAM: akun yang dipakai aplikasi hanya diberi akses ke bucket dan aksi yang benar-benar dibutuhkan.
4. Pantau aktivitas akun AWS (misalnya dengan CloudTrail) untuk mendeteksi penggunaan kredensial yang mencurigakan.
5. Biasakan pengujian keamanan dan *security awareness* bagi tim pengembang.

### Bounty?

Bug bounty hunting adalah kegiatan sukarela. Pada perusahaan yang tidak menyelenggarakan program bug bounty resmi, kita tidak bisa menuntut apa pun, baik respons maupun hadiah. Untuk laporan ini, saya mendapat sertifikat apresiasi.

### Referensi

- <https://owasp.org/www-project-top-ten/2017/A3_2017-Sensitive_Data_Exposure>
- <https://medium.com/shallvhack/owasp-sensitive-data-exposure-attacks-7ef41e6b4a59>
- <https://teguh.co/ssrf-vulnerability-dan-aws-s3-bucket-misconfiguration-di-placeit-envato/>
