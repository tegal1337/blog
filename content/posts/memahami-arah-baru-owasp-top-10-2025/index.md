---
title: Memahami Arah Baru OWASP Top 10 2025
date: '2025-11-07T03:50:32+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /memahami-arah-baru-owasp-top-10-2025/
author: Danang Avan Maulana
categories:
- Infosec
- Opini
tags:
- Infosec
- OWASP Top 10
- Penetration Testing
- Pentesting
- Web Security
description: 'Analisis arah baru OWASP Top 10 2025 untuk pentester dan security researcher, dari metodologi berbasis data dan survei sampai daftar final kategorinya.'
wp_id: 5172
cover:
  image: image-generator-6.png
  alt: Memahami Arah Baru OWASP Top 10 2025
  relative: true
authors:
- dalpan
---

*(Analisis dan refleksi untuk praktisi pentest dan security researcher)*

> **Pembaruan:** artikel ini awalnya ditulis saat OWASP baru merilis pengantar dan *release candidate* OWASP Top 10:2025. Daftar finalnya kini sudah terbit, dan isinya saya tambahkan di bagian akhir artikel.

OWASP akhirnya merilis halaman pengantar untuk OWASP Top 10 2025, bersamaan dengan versi *release candidate* yang dibuka untuk masukan komunitas. Halaman ini memberi konteks tentang bagaimana versi baru disusun: berbasis data, melibatkan komunitas, dan berfokus pada risiko modern yang mencerminkan cara aplikasi dikembangkan hari ini.

<https://owasp.org/Top10/2025/0x00_2025-Introduction/>

Halaman tersebut tidak hanya berisi daftar kategori, tapi juga menjelaskan arah, metodologi, dan prinsip di balik penyusunan versi 2025. Dan di sinilah sebenarnya poin pentingnya: OWASP sedang melakukan rekalibrasi terhadap cara komunitas menilai “risiko aplikasi web” di era yang lebih kompleks di mana API, supply chain, cloud-native, dan AI sudah jadi bagian dari ekosistem yang sama.

**Data-driven, dilengkapi survei komunitas**

Seperti versi 2021, versi 2025 disusun terutama dari data. OWASP melakukan *data call* global kepada vendor pengujian, platform, dan perusahaan keamanan agar mereka menyumbang dataset temuan yang terstandarisasi. Delapan kategori dipilih dari data tersebut, sedangkan dua kategori lainnya dipilih lewat survei komunitas, untuk menangkap risiko yang belum banyak terekam oleh data pengujian. Di versi 2025, dua kategori yang dipilih lewat survei adalah *Software Supply Chain Failures* dan *Logging & Alerting Failures*.

![](2025-mappings.png)

Hal ini menjadi penting karena industri keamanan kini punya rentang permasalahan yang sangat luas. Dalam konteks pentest, kita tahu betul bahwa satu kategori seperti “Broken Access Control” bisa muncul dalam puluhan bentuk berbeda, dari API-level authorization hingga policy misalignment di sistem mikroservis. Maka, tanpa pendekatan data yang masif dan terverifikasi, daftar risiko akan selalu bias terhadap jenis organisasi tertentu.

Pendekatan ini juga berarti OWASP Top 10 2025 tidak terbit “cepat”. Ada proses validasi, agregasi, dan masukan komunitas sebelum daftar akhir disahkan.

**Menggeser fokus: dari bug ke risiko sistemik**

Tren yang bisa ditangkap dari pengantar resmi OWASP adalah pergeseran fokus.  
Bukan lagi sekadar “kerentanan spesifik” seperti SQLi, XSS, atau CSRF yang mendominasi daftar. Tetapi “risiko sistemik” yang muncul karena kegagalan desain, orkestrasi, dan kontrol di seluruh ekosistem aplikasi.

Insecure Design, yang pertama kali masuk di 2021, tetap relevan karena banyak organisasi gagal di level arsitektur, bukan di level coding. Supply chain security juga menjadi bagian sentral, sejalan dengan meningkatnya ketergantungan pada dependency dan integrasi SaaS.

Dalam konteks ini, pendekatan OWASP sejalan dengan realitas di lapangan yang kami hadapi di Tegalsec: kerentanan hari ini jarang berdiri sendiri. Satu misconfiguration kecil di vendor cloud bisa membuka jalur ke ratusan subdomain dan sistem lain.

**Arah integrasi: Web, API, dan komponen modern**

OWASP tidak lagi melihat web application sebagai entitas tunggal. Aplikasi modern hidup berdampingan dengan API, komponen pihak ketiga, container, serta pipeline CI/CD. Maka daftar 2025 nanti diharapkan mencerminkan hal tersebut.

Dalam praktik pentest, ini artinya pendekatan harus mulai lintas-layer. Tidak cukup lagi menguji endpoint web saja—tetapi juga supply chain logic, dependensi eksternal, dan integritas pipeline.  
Sebagai contoh:

- Uji akses kontrol tidak berhenti di level session, tapi sampai cross-service privilege antara API gateway dan modul backend.
- Uji data integrity mencakup validasi signature artefak build dan update mekanisme distribusi.
- Uji logging dan monitoring tidak hanya melihat ada/tidaknya log, tetapi apakah event penting bisa terdeteksi oleh sistem SIEM organisasi.

Pendekatan ini membuat OWASP Top 10 bukan hanya referensi bug, tapi blueprint arsitektur keamanan yang lebih utuh.

**Dampak langsung bagi pentester**

Untuk kita yang berada di lapangan, perubahan ini tidak berarti menunggu daftar baru selesai. Justru sekarang waktu yang tepat untuk menyesuaikan metodologi pengujian.  
Beberapa poin praktis:

1. Perluas ruang lingkup pengujian agar mencakup *supply chain* dan *API interaction*, bukan hanya web endpoint.
2. Mulai dokumentasikan temuan dengan konteks desain bukan sekadar payload dan respons. Misalnya, bagaimana arsitektur otorisasi yang lemah bisa memicu *Broken Access Control*.
3. Gunakan hasil analisis untuk membantu klien membangun *threat model* yang lebih realistis.
4. Update template laporan agar menyertakan kolom kategori OWASP Top 10:2025 untuk memudahkan mapping.

Pendekatan ini membuat laporan kita tetap relevan dengan arah terbaru OWASP.

**Daftar final OWASP Top 10:2025**

Daftar akhirnya diumumkan OWASP pada November 2025:

1. **A01:2025 – Broken Access Control** (tetap di posisi pertama, kini juga mencakup SSRF)
2. **A02:2025 – Security Misconfiguration** (naik dari posisi 5)
3. **A03:2025 – Software Supply Chain Failures** (baru, perluasan dari *Vulnerable and Outdated Components*)
4. **A04:2025 – Cryptographic Failures**
5. **A05:2025 – Injection**
6. **A06:2025 – Insecure Design**
7. **A07:2025 – Authentication Failures**
8. **A08:2025 – Software or Data Integrity Failures**
9. **A09:2025 – Logging & Alerting Failures**
10. **A10:2025 – Mishandling of Exceptional Conditions** (baru, tentang penanganan error dan kondisi tak terduga)

Arah yang dibahas di atas terbukti: supply chain masuk sebagai kategori tersendiri, dan fokus bergeser ke akar masalah seperti konfigurasi, desain, dan penanganan kondisi abnormal, bukan sekadar daftar bug.

Referensi: [OWASP Top 10:2025](https://owasp.org/Top10/2025/)

**Kesimpulan**

OWASP Top 10 2025 bukan sekadar revisi daftar risiko; ini adalah upaya menggeser cara komunitas memandang keamanan aplikasi. Dari sekadar “menemukan bug” menuju “memahami konteks risiko yang kompleks”.

Bagi kami di Tegalsec, arah ini sejalan dengan pengalaman di lapangan: bug jarang berdiri sendiri, dan solusi teknis tidak akan efektif tanpa memahami sistem di sekitarnya.  
Dengan daftar final yang sudah terbit, saatnya beradaptasi dan membangun pendekatan pengujian yang lebih sistemik, lintas-layer, dan berbasis data.

Karena pada akhirnya, keamanan aplikasi tidak hanya tentang menemukan celah, tetapi tentang memahami pola yang membuat celah itu terus berulang.
