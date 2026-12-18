---
title: Menggunakan Google Search Operator untuk Mencari Informasi yang Spesifik
date: '2019-11-08T14:33:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /menggunakan-google-search-operator-untuk-mencari-informasi-yang-spesifik/
author: Danang Avan Maulana
categories:
- Tutorial
- Tutorials
tags: []
description: Cara memakai operator pencarian Google seperti before, after, site, OR, tanda minus, dan filetype untuk mendapatkan hasil yang lebih relevan dan spesifik.
wp_id: 2674
authors:
- dalpan
---

Google mengindeks situs web dalam jumlah yang sangat besar, sehingga hasil pencarian sering tidak sesuai dengan yang kita cari. Algoritma pencarian Google bisa saja menampilkan banyak hasil yang tidak relevan. Dengan bantuan **operator pencarian**, kita bisa lebih mudah menemukan informasi yang spesifik, terkait waktu tertentu, atau yang sulit ditemukan.

[![](Google-Operator-Tegal1337-4247c7.png)](Google-Operator-Tegal1337-4247c7.png)

Contoh kasusnya begini: saya ingin mencari artikel tentang masalah pada sebuah library Python.

[![](Screenshot_2019-11-08-ImportError-no-module-named-scappy-all---Penelusuran-Googl-85e569.png)](Screenshot_2019-11-08-ImportError-no-module-named-scappy-all---Penelusuran-Googl-85e569.png)

Lihat hasilnya? Untuk library yang aktif diperbarui, artikel dari tahun 2014 masih menjadi hasil teratas di pencarian tahun 2019.

Contoh lain, saya ingin mencari fitur `std::list` di [C++](/category/cpp/) dengan kata kunci `std :: list`. Ternyata hasilnya banyak yang tidak relevan, bahkan ada artikel kesehatan yang muncul karena kata "std" juga singkatan istilah medis.

[![](Screenshot_2019-11-08-std-list---Penelusuran-Google-d2cc9d.png)](Screenshot_2019-11-08-std-list---Penelusuran-Google-d2cc9d.png)

Karena itu, saya ingin berbagi cara memakai operator untuk menemukan apa yang benar-benar kita cari.

Yang dibutuhkan cukup browser dan akses internet. Kalau perlu, segelas kopi.

Berikut beberapa operator yang sering dipakai:

[![](Screenshot_2019-11-08-Untitled-spreadsheet-8ae495.png)](Screenshot_2019-11-08-Untitled-spreadsheet-8ae495.png)

Daftar operator yang didokumentasikan resmi oleh Google bisa dilihat di [halaman bantuan Google Penelusuran](https://support.google.com/websearch/answer/2466433).

## Mencari hasil terkait software

Saat mencari jawaban seputar software, hal terpenting yang perlu dipertimbangkan adalah **waktu**. Software terus diperbarui, jadi jawaban lama bisa sudah tidak berlaku.

Ada dua cara untuk mengatasinya:

1. Klik **Alat** (*Tools*), lalu ubah **Kapan saja** (*Any time*) menjadi rentang waktu tertentu, misalnya **Tahun lalu**.
2. Pakai operator **`before:`** dan **`after:`** untuk membatasi hasil sebelum atau sesudah tanggal tertentu, misalnya `after:2019-01-01`.

[![](Screenshot_2019-11-08-wisata-tegal-before-2017---Penelusuran-Google-445891.png)](Screenshot_2019-11-08-wisata-tegal-before-2017---Penelusuran-Google-445891.png)

Tanggal terbit artikel juga bukan jaminan, karena tanggal di banyak situs bisa diatur sendiri oleh pengelolanya. Sebagai contoh, saya membandingkan hasil pencarian kata "Beasiswa" di dua situs berita dengan operator `site:`, `OR`, dan `before:`:

```text
site:metrojateng.com OR site:radartegal.com before:2017 "Beasiswa"
```

[![](Screenshot_2019-11-08-site-metrojateng-com-OR-site-radartegal-com-before-2017-Be-a43a77.png)](Screenshot_2019-11-08-site-metrojateng-com-OR-site-radartegal-com-before-2017-Be-a43a77.png)

Dengan menambahkan `before:2017`, hasil yang tampil hanya halaman yang diterbitkan **sebelum** 2017 di kedua situs tersebut.

## Menghapus hasil yang tidak diinginkan

Misalnya kita mencari "Beasiswa Tegal" tapi tidak ingin hasil yang membahas kuliah. Gunakan operator **minus (`-`)** untuk mengecualikan kata tertentu:

```text
"Beasiswa Tegal" -kuliah
```

[![](Screenshot_2019-11-08--Beasiswa-Tegal--kuliah---Penelusuran-Google-221985.png)](Screenshot_2019-11-08--Beasiswa-Tegal--kuliah---Penelusuran-Google-221985.png)

Operator minus juga bisa digabung dengan `site:` untuk menyembunyikan situs tertentu dari hasil pencarian, misalnya:

```text
"Beasiswa Tegal" -site:contoh.com
```

## Mencari file di domain tertentu

Operator `site:` bisa digabung dengan **`filetype:`** untuk mencari jenis file tertentu di sebuah domain, misalnya dokumen PDF resmi:

```text
site:contoh.ac.id filetype:pdf "pedoman akademik"
```

Teknik yang sama sering memperlihatkan file yang seharusnya tidak dipublikasikan, misalnya dokumen berisi data pribadi warga atau pelanggan. Kalau kalian menemukan dokumen seperti itu, jangan diunduh atau disebarkan. Laporkan ke pengelola situsnya agar segera ditarik.

Pengetahuan ini berguna bukan hanya untuk orang keamanan, tapi bagi siapa pun yang sering mencari informasi teknis. Versi lanjutan dari teknik ini dikenal sebagai **Google dorking**, yaitu memakai kombinasi operator untuk menemukan halaman atau sistem yang terekspos. Bagi pemilik situs, teknik yang sama bisa dipakai untuk mengecek apakah ada file sensitif milik sendiri yang terindeks.
