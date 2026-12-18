---
title: 'Metode Melacak Ponsel: Triangulasi BTS'
date: '2024-04-04T00:03:32+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /methode-melacak-ponsel-triangulating-with-bts-for-swift-recovery/
author: Danang Avan Maulana
categories:
- Infosec
- Network
tags:
- BTS
- Phone Tracking
- Triangulation
description: Cara kerja pelacakan lokasi ponsel lewat BTS, mulai dari HLR, MCC, MNC, LAC, Cell ID, dan IMEI sampai triangulasi tiga menara, dan siapa yang sebenarnya bisa melakukannya.
wp_id: 4533
cover:
  image: giadungnhaviet_GSM-cell-based-location-Mobile-device-applying-the-triangulation-.jpg
  alt: Metode Melacak Ponsel | Triangulating with BTS for Swift Recovery
  relative: true
authors:
- dalpan
---

Artikel ini lahir dari keresahan saya. Karena dikenal orang sekitar sebagai "orang yang paham komputer", saya sering ditanya, atau diminta, untuk melacak ponsel yang hilang atau dicuri.

Kalau bicara pelacakan ponsel, yang terbayang biasanya adegan dramatis di film hacker atau cerita detektif. Di dunia nyata, salah satu teknik dasarnya adalah **triangulasi** (lebih tepatnya *trilaterasi*) menggunakan menara seluler.

## HLR bukan alat pelacak

Sebelum masuk ke triangulasi, kita bahas dulu **HLR** (*Home Location Register*). HLR adalah basis data milik operator yang menyimpan data pelanggan, misalnya nomor, layanan yang aktif, dan jaringan tempat pelanggan sedang terdaftar. HLR adalah komponen inti jaringan GSM.

Di internet banyak beredar "cek HLR" untuk menebak asal nomor HP dari digit awalnya. Ambil contoh nomor fiktif 0812 1234 5678:

- Awalan **0812** menunjukkan nomor itu diterbitkan oleh Telkomsel.
- Beberapa digit berikutnya sering disebut "kode HLR" dan dulu dipakai untuk menebak kota tempat nomor itu pertama kali diterbitkan. Panjang dan pembagiannya ditentukan masing-masing operator, dan tidak dipublikasikan secara resmi.
- Sisanya adalah nomor pelanggan.

Karena nomor HP dibawa ke mana-mana, cara ini **bukan metode pelacakan lokasi**. Paling jauh hanya memberi petunjuk tempat nomor itu diterbitkan, bukan di mana pemiliknya berada sekarang. Apalagi sekarang kartu perdana dijual lintas daerah, sehingga tebakan dari digit nomor makin tidak bisa dipegang.

## Data yang terlihat oleh jaringan seluler

Yang perlu digarisbawahi: agar bisa menelepon, SMS, atau memakai data seluler, ponsel harus terhubung ke [BTS (Base Transceiver Station)](https://id.wikipedia.org/wiki/Base_Transceiver_Station). Selama terhubung, jaringan operator mengetahui beberapa identitas berikut:

![](pemancar-bts.png)

*Pemancar BTS. Sumber: rumahstudio*

- **MCC (Mobile Country Code)**: tiga digit kode negara jaringan seluler. MCC Indonesia adalah **510**. Contoh lain: Malaysia 502, Singapura 525, India 404, Jepang 440.
- **MNC (Mobile Network Code)**: dua atau tiga digit kode operator di suatu negara. Di Indonesia, contohnya Telkomsel 10, XL 11, Indosat 01 dan 21, serta Smartfren 28. Daftar lengkap dan terkininya bisa dicek di <https://www.mcc-mnc.com/>.
- **LAC/TAC (Location Area Code/Tracking Area Code)**: kode area yang mengelompokkan sejumlah sel dalam satu wilayah. LAC dipakai di 2G/3G, TAC di 4G.
- **CID (Cell ID)**: identitas unik setiap sel, yaitu satu sektor antena di sebuah BTS. Gabungan MCC, MNC, LAC, dan CID menunjuk satu sel tertentu, dan lokasi sel itu diketahui operator.
- **IMEI (International Mobile Equipment Identity)**: nomor 15 digit yang menjadi identitas perangkat. IMEI melekat pada ponselnya, bukan pada kartu SIM, jadi tidak berubah meskipun SIM diganti.
- **IMSI (International Mobile Subscriber Identity)**: identitas pelanggan yang tersimpan di kartu SIM.

Contohnya, sebuah ponsel di Indonesia (MCC 510) memakai Telkomsel (MNC 10), berada di area tertentu (LAC), dan terhubung ke satu sel (CID). Dari data ini saja operator sudah tahu kira-kira di area mana ponsel itu berada, seluas jangkauan sel tersebut. Ukurannya bisa ratusan meter di kota sampai beberapa kilometer di daerah sepi.

Karena IMEI melekat di perangkat, mengganti nomor tidak otomatis membuat ponsel "hilang" dari jaringan. Begitu ponsel itu terhubung lagi dengan kartu apa pun, IMEI-nya ikut terlihat oleh operator.

## Triangulasi dalam pelacakan ponsel

Triangulasi adalah cara menentukan posisi sebuah objek dari setidaknya tiga titik acuan yang lokasinya diketahui. Pada ponsel, titik acuannya adalah menara BTS. Jaraknya diperkirakan dari kekuatan sinyal atau dari waktu tempuh sinyal (*timing advance*).

Teknik ini **tidak bisa dilakukan sembarang orang**. Data sel, IMEI, dan pengukuran sinyal hanya dipegang oleh operator seluler, dan hanya dibuka lewat prosedur hukum yang sah. Jadi kalau ada "jasa lacak HP" yang mengaku bisa menemukan lokasi siapa pun hanya dari nomor, sebaiknya waspada karena kemungkinan besar itu penipuan.

Antena BTS umumnya dibagi menjadi tiga sektor yang masing-masing mengarah ke sudut berbeda. Kita sebut saja sektor Alpha, Beta, dan Gamma (α, β, γ). Dari sektor mana ponsel terhubung, operator tahu ke arah mana ponsel berada dari menara tersebut.

Mari lihat contohnya:

![](Fotoram.io_.png)

Di contoh ini, ponsel terdeteksi di sektor Gamma (γ) milik menara merah, dengan perkiraan jarak sekitar 4 mil (±6,4 km). Artinya posisinya ada di sepanjang busur berjari-jari 6,4 km di sektor tersebut.

Ponsel juga menangkap sinyal dari menara lain di sekitarnya, misalnya menara biru.

![](triangulasi-tegalsec.jpg)

*Cell tower triangulation. Sumber: gpyes*

Sekarang lokasinya lebih jelas. Ponsel berada:

- sekitar 4 mil (6,4 km) dari menara merah, di sektor Gamma (γ), dan
- sekitar 5 mil (8 km) dari menara biru, di sektor Alpha (α).

Dua lingkaran jarak biasanya berpotongan di dua titik, jadi posisinya belum pasti. Di sinilah menara ketiga berperan untuk melengkapi triangulasi.

![](tower-4.jpg)

*Cell tower triangulation. Sumber: gpyes*

Titik pertemuan ketiga lingkaran jarak itulah perkiraan posisi ponsel (lingkaran merah). Dengan cara ini lokasi bisa diperkirakan tanpa GPS, meskipun akurasinya jauh di bawah GPS. Hasilnya bisa meleset puluhan sampai ratusan meter, tergantung kerapatan BTS di daerah tersebut.

## Rumus sederhananya

Secara matematis, ini adalah soal **trilaterasi**: mencari titik (x, y) yang jaraknya ke tiga titik yang diketahui, (x₁, y₁), (x₂, y₂), dan (x₃, y₃), masing-masing r₁, r₂, dan r₃:

```
(x - x1)² + (y - y1)² = r1²
(x - x2)² + (y - y2)² = r2²
(x - x3)² + (y - y3)² = r3²
```

Jika persamaan pertama dikurangi persamaan kedua, dan persamaan kedua dikurangi persamaan ketiga, kuadratnya hilang dan tersisa dua persamaan linear:

```
2(x2 - x1)x + 2(y2 - y1)y = r1² - r2² - x1² + x2² - y1² + y2²
2(x3 - x2)x + 2(y3 - y2)y = r2² - r3² - x2² + x3² - y2² + y3²
```

Dua persamaan ini bisa langsung diselesaikan untuk mendapat x dan y. Di dunia nyata pengukuran jarak selalu punya galat, sehingga ketiga lingkaran jarang bertemu tepat di satu titik. Karena itu operator biasanya memakai metode *least squares* untuk mencari titik yang paling cocok.

## Kesimpulan

Triangulasi BTS memungkinkan lokasi perangkat diperkirakan tanpa GPS, dan mengganti nomor tidak membuat perangkat lepas dari pencatatan jaringan. Tapi data yang dibutuhkan hanya dipegang operator, sehingga orang biasa, termasuk yang "jago komputer", tidak bisa melacak ponsel siapa pun hanya bermodal nomor HP.

Untuk ponsel yang hilang, cara paling realistis adalah fitur bawaan seperti **Find My Device** (Android) atau **Find My** (iPhone). Pastikan fitur itu sudah aktif sebelum ponsel hilang. Pemahaman ini juga mengingatkan kita bahwa privasi di jaringan seluler punya batas yang perlu disadari.

Referensi:

- [Cell Tower Triangulation (gpyes)](https://www.gpyes.com.au/cell-phone-triangulation)
- [Mobile Phone Forensics: Theory, Andri Puspo Heriyanto (Google Books)](https://books.google.de/books?id=erg5DgAAQBAJ&pg=PA66)
- [Mobile Country Codes dan Mobile Network Codes (mcc-mnc.com)](https://www.mcc-mnc.com/)
