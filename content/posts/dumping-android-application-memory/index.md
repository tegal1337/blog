---
title: Dumping Android Application Memory
date: '2024-05-15T22:35:40+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /dumping-android-application-memory/
author: Danang Avan Maulana
categories:
- Android
- Infosec
- Mobile Pentest
tags:
- Android Pentest
- Dumping Memory
- Infosec
- Mobile Pentest
description: 'Cara melakukan dumping memori aplikasi Android dengan Frida dan Fridump, lalu menganalisis hasilnya untuk menemukan data sensitif seperti kredensial yang tertinggal.'
wp_id: 4688
cover:
  image: Blue-Futuristic-Technology-Presentation.png
  alt: Dumping Android Application Memory
  relative: true
authors:
- dalpan
---

*Dumping Android application memory* adalah proses mengambil isi memori sebuah aplikasi Android yang sedang berjalan. Selama aplikasi berjalan, variabel, objek, dan struktur data lainnya tersimpan di memori. Dengan memory dump, peneliti keamanan atau developer bisa menganalisis data tersebut.

Tujuannya bisa untuk analisis keamanan, *debugging*, atau forensik. Dari *snapshot* memori, kita bisa menemukan data sensitif yang tertinggal dan memahami perilaku aplikasi.

Aplikasi yang menangani data sangat sensitif, seperti aplikasi perbankan, sebaiknya tidak menyimpan data itu di memori lebih lama dari yang diperlukan, karena penyerang dengan akses ke perangkat bisa memanfaatkan memory dump untuk mencurinya. Di artikel ini saya mencoba proses dumping memori aplikasi Android menggunakan Fridump.

Kebutuhan:

- Device yang telah diroot ataupun emulator seperti [Genymotion](https://www.genymotion.com/)
- [Android Debug Bridge (ADB)](https://developer.android.com/tools/adb)
- [Frida server](https://frida.re/)
- [Fridump](https://github.com/Nightbringer21/fridump)

Saya anggap semua kebutuhan di atas sudah siap. Pastikan versi frida-server di perangkat sama dengan versi Frida di komputer, lalu jalankan frida-server:

```
└─$ adb shell
vbox86p:/ # cd /data/local/tmp/
vbox86p:/data/local/tmp # ls
frida-server-16.2.1-android-x86_64
vbox86p:/data/local/tmp # ./frida-server-16.2.1-android-x86_64 &
[1] 4494
vbox86p:/data/local/tmp #
```

![](Screenshot_47.png)

Di terminal komputer, cek koneksi ke frida-server dengan `frida-ps -U` (`-U` berarti perangkat USB):

```
frida-ps -U
```

![](Screenshot_46.png)

Setelah mendapat nama proses aplikasinya, jalankan Fridump. Opsi `-s` membuat Fridump sekaligus mengekstrak string dari hasil dump:

```
python3 fridump.py -U -s InsecureBankv2
```

![](Screenshot_45.png)

Setelah dump selesai, langkah berikutnya adalah menganalisis isinya. Memory dump berisi banyak hal, dari string, potongan kode, sampai data sensitif. Beberapa teknik analisisnya:

1. **Analisis string:** cari string yang mungkin berisi password, token, API key, atau kunci enkripsi.
2. **Analisis data aplikasi:** cari sisa respons API, data pribadi pengguna, atau data transaksi yang seharusnya sudah dihapus dari memori.
3. **Analisis kode dan pola:** cari potongan kode, URL endpoint, atau pola yang mengungkap logika aplikasi.

Sebagai contoh, saya akan melakukan analisis string sederhana. Hasil dump disimpan di folder `dump`, yang salah satu isinya adalah `strings.txt`:

```
ls | grep -i 'string'
```

![](Screenshot_49.png)

Saya mencari username `dinesh` (akun bawaan InsecureBankv2), dan hasilnya seperti di bawah ini:

```
grep -a 'dinesh' strings.txt
```

![](Screenshot_48.png)

Kesimpulannya, memory dumping adalah teknik mengambil data dari memori aplikasi yang sedang berjalan, dan sering dipakai dalam pengujian keamanan untuk menemukan data sensitif yang tertinggal. Dari sisi developer, mitigasinya antara lain: simpan rahasia di `char[]` atau `byte[]` lalu timpa isinya setelah dipakai (jangan di `String` yang tidak bisa dihapus), minimalkan berapa lama data sensitif berada di memori, dan tambahkan deteksi root serta Frida untuk aplikasi berisiko tinggi. Fridump adalah tool yang berguna, tapi harus dipakai secara bertanggung jawab.

Referensi :

- [Manage your app’s memory  |  App quality  |  Android Developers](https://developer.android.com/topic/performance/memory)
- [Testing Memory for Sensitive Data – OWASP Mobile Application Security](https://mas.owasp.org/MASTG/tests/android/MASVS-STORAGE/MASTG-TEST-0011/#static-analysis)
- [Dumping Android application memory with fridump » Security Grind](https://securitygrind.com/dumping-android-application-memory-with-fridump/)
