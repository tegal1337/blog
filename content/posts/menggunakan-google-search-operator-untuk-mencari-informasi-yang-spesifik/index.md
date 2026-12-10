---
title: Menggunakan Google Search Operator untuk Mencari Informasi yang Spesifik
date: '2019-11-08T14:33:00+07:00'
lastmod: '2019-11-08T14:33:00+07:00'
url: /menggunakan-google-search-operator-untuk-mencari-informasi-yang-spesifik/
author: Danang Avan M
categories:
- Tutorial
- Tutorials
tags: []
description: Google adalah database yang sangat besar dari situs web yang diindeks didalamnya, Maka dari itu dalam hal pencarian…
wp_id: 2674
authors:
- dalpan
---

Google adalah database yang sangat besar dari situs web yang diindeks didalamnya, Maka dari itu dalam hal pencarian biasanya Google tidak menampilkan hasil pencarian yang kita cari. Algoritma di balik pencarian Google dapat menyebabkan banyak hasil yang tidak relevan. Namun, dengan bantuan Operator ini, kita dapat lebih mudah saat mencari informasi yang sensitif terhadap waktu atau yang sulit ditemukan.

[![](Google-Operator-Tegal1337-4247c7.png)](Google-Operator-Tegal1337-4247c7.png)

Contoh kasus seperti ini, saya ingin mencari sebuah artikel tentang permasalahan pada python.

[![](Screenshot_2019-11-08-ImportError-no-module-named-scappy-all---Penelusuran-Googl-85e569.png)](Screenshot_2019-11-08-ImportError-no-module-named-scappy-all---Penelusuran-Googl-85e569.png)

Bisa dilihat hasilnya ? Untuk pencarian tentang library yang selalu update secara aktif, sebuah artikel dari 2014 masih menjadi prioritas untuk hasil yang disajikan pada 2019.  
Satu contoh kasus lagi, disini saya ingin mencari [Standar](https://www.tegal-1337.com/search/label/Cpp?max-results=8) [list feature C++](https://www.blogger.com/u/1/null), dengan query “std :: list”. But.. tapi apa yang saya dapat ? Kebanyakan tidak relevan bahkan ada artikel tentang Penyakit sexual menular apaan dahh -_

[![](Screenshot_2019-11-08-std-list---Penelusuran-Google-d2cc9d.png)](Screenshot_2019-11-08-std-list---Penelusuran-Google-d2cc9d.png)

Maka dari itu saya ingin menuliskan cara memahami Google menemukan informasi dan menggunakan operator untuk mencari apa yang kita inginkan.

Pertama apa yang kita butuhkan ?

Yang terpeting adalah browser dan akses internet udah itu aja, satu lagi segelas kopi biar gak sepaneng. Dari tadi kek serius amat wkwk.

Coba liat beberapa operator di bawah ini :

[![](Screenshot_2019-11-08-Untitled-spreadsheet-8ae495.png)](Screenshot_2019-11-08-Untitled-spreadsheet-8ae495.png)

Untuk melihat daftar operator Google yang terdokumentasi bisa klik [disini](https://support.google.com/websearch/answer/2466433)   
**Finding Software Related Result**

Nah disini saat kita mencari pertanyaan yang berkisar seputar software, salah satu hal paling penting untuk dipertimbangkan adalah waktu. Ketika sesuatu dirilis pastinya akan selalu update nantinya, jangan sampai sesuatu hasil yang gak berguna yang kita dapat.

Ada dua cara untuk mengatasi ini. Yang pertama adalah mengklik opsi “Alat” dan kemudian “kapan saja”, dan pilih “tahun lalu.” Yang kedua adalah menentukan tanggal untuk menemukan hasil sebelum atau sesudah. Format untuk ini adalah before:tanggal dan after:tanggal.

[![](Screenshot_2019-11-08-wisata-tegal-before-2017---Penelusuran-Google-445891.png)](Screenshot_2019-11-08-wisata-tegal-before-2017---Penelusuran-Google-445891.png)

Tanggal rilis dari suatu artikel juga bukan jaminan, karena saya juga mempunyai web dimana web tersebut bisa diatur untuk mempublikasikan artikel. So sebagai contoh saya ingin membandingkan suatu hasil pencarian antara web metrojateng.com dengan radartegal.com dengan query “Beasiswa”

```
site:metrojateng.com OR site:radartegal.com before:2017 "Beasiswa"
```

[![](Screenshot_2019-11-08-site-metrojateng-com-OR-site-radartegal-com-before-2017-Be-a43a77.png)](Screenshot_2019-11-08-site-metrojateng-com-OR-site-radartegal-com-before-2017-Be-a43a77.png)

Dengan menambahkan before:2017 ke string, kita hanya akan menemukan hasil setelah 2017 diterbitkan di situs web ini.  
**Removing Unwanted Results**

Katakanlah kita perlu menghapus hasil pencarian yang tidak diinginkan, contoh  “Beasiswa Tegal”. Cara paling sederhana untuk melakukan ini adalah dengan operator (-), yang dapat kita gunakan untuk menghilangkan hasil yang mengandung frase kunci yang tidak ada dalam hasil yang kita inginkan.

Misal kita tidak ingin menampilkan hasil yang mengandung kata “kuliah”. kita bisa tambahkan query seperti ini “Beasiswa Tegal” -kuliah

**[![](Screenshot_2019-11-08--Beasiswa-Tegal--kuliah---Penelusuran-Google-221985.png)](Screenshot_2019-11-08--Beasiswa-Tegal--kuliah---Penelusuran-Google-221985.png)**

Nah disini kita juga bisa memfilter web tertentu yang tidak kita inginkan muncul di hasil pencarian, Misal web tribunnews.com ingin kita hilangkan saat mencari berita. kenapa tribunnews min ? yamaap kalo makin diliat isinya cuman penjilat seo bukan berita lagi upsss 😡

|  |
| --- |
|  |
| Sebelum menggunakan operator filter (-) |

|  |
| --- |
|  |
| Sesudah menggunakan operator filter (-) |

**Identifying Files on Specific Domains**

Kita juga dapat mencari file tertentu dengan menggabungkan situs dan operator file type, memungkin menemukan file yang seharusnya tidak dibuat untuk publik. Bisa juga menemukan dokumen resmi dari suatu web. Salah satu contoh type file yang sangat relevan adalah PDF

[![](Screenshot_2019-11-08-site-tegalkab-go-id-filetype-pdf-nik-kk-alamat---Penelusur-a27717.png)](Screenshot_2019-11-08-site-tegalkab-go-id-filetype-pdf-nik-kk-alamat---Penelusur-a27717.png)

Bisa dilihat file sensitif yang berisi nik kk dari website tegalkab.go.id bisa kita peroleh secara mudah, bayangkan betapa mirisnya privacy seseorang -_

Pengetahuan ini berguna tidak hanya untuk hacker tetapi bagi siapa pun yang perlu mencari pertanyaan tentang teknologi atau software dan sebagainya. Adapaun versi yang lebih canggih (ngeri) dari ini, yaitu Google Dorking, yang memungkinkan kita untuk mencari sistem yang memiliki kerentanan dengan menggunakan operator untuk menemukan string teks pada halaman yang terpublik.

Sekian terima kasih.
