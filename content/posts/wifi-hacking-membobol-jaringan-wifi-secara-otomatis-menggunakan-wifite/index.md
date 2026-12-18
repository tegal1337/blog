---
title: 'WIFI HACKING | Menguji Keamanan Jaringan Wi-Fi Secara Otomatis Menggunakan Wifite'
date: '2020-10-20T05:37:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /wifi-hacking-membobol-jaringan-wifi-secara-otomatis-menggunakan-wifite/
author: Danang Avan Maulana
categories:
- Exploit
- Wireless
tags: []
description: Cara menguji keamanan jaringan Wi-Fi milik sendiri secara otomatis dengan Wifite, mulai dari instalasi, monitor mode, sampai cara melindungi Wi-Fi dari serangan serupa.
wp_id: 2646
cover:
  image: Screenshot_2020-10-19_23-12-11.png
  alt: WIFI HACKING | Membobol Jaringan Wifi Secara Otomatis Menggunakan Wifite
  relative: true
authors:
- dalpan
---

[![](Screenshot_2020-10-19_23-12-11.png)](Screenshot_2020-10-19_23-12-11.png)

> **Disclaimer:** gunakan informasi ini hanya untuk menguji jaringan Wi-Fi milik sendiri atau yang sudah memberi izin tertulis. Membobol jaringan orang lain adalah tindak pidana, dan segala akibat dari penyalahgunaan informasi ini menjadi tanggung jawab pelakunya.

Kali ini saya menjelaskan cara menguji keamanan jaringan Wi-Fi secara otomatis menggunakan **Wifite**.

**Apa itu Wifite ?**

Wifite adalah tool pengujian keamanan jaringan nirkabel yang ditulis dengan Python. Pada dasarnya Wifite menggabungkan dan mengotomatiskan beberapa tool lain seperti airmon-ng, aircrack-ng, reaver, dan tshark, untuk berbagai keperluan:

- mengaktifkan *monitor mode*;
- memindai jaringan di sekitar;
- menangkap *handshake* WPA/WPA2 dan PMKID;
- memvalidasi *handshake*;
- memecahkan password (*cracking*) dengan wordlist;
- menganalisis output dan paket yang ditangkap.

Kelebihan utama Wifite: setelah target dipilih, Wifite otomatis mencoba teknik-teknik yang sesuai dengan konfigurasi jaringan tersebut. Misalnya jika WPS aktif, Wifite akan mencoba serangan PIN WPS (termasuk Pixie Dust), lalu beralih ke penangkapan PMKID atau *handshake* jika cara pertama gagal.

**Bagaimana cara menginstall Wifite ?**

Di distro pentest seperti Kali Linux dan Parrot OS, Wifite biasanya sudah terpasang. Cukup ketik `sudo wifite` di terminal. Di Kali juga bisa dipasang lewat `sudo apt install wifite`. Untuk distro lain, ikuti instalasi manual di bawah ini.

Wifite juga membutuhkan **adapter Wi-Fi yang mendukung monitor mode dan packet injection**. Banyak adapter bawaan laptop tidak mendukungnya.

**Install Dependensi**

Sebelum memasang Wifite, pasang dulu tool pendukungnya seperti hcxdumptool, hcxtools, pixiewps, dan reaver. Sesuaikan dengan distro yang kalian pakai. Daftar lengkapnya ada di <https://github.com/derv82/wifite2#required-tools>.

```
sudo apt-get update
sudo apt-get install git libcurl4-openssl-dev libssl-dev zlib1g-dev libpcap-dev build-essential aircrack-ng
```

Memasang hcxdumptool dan hcxtools:

```
cd /tmp && git clone https://github.com/ZerBea/hcxdumptool.git
cd hcxdumptool && make
sudo make install
```

```
cd /tmp && git clone https://github.com/ZerBea/hcxtools.git
cd hcxtools && make
sudo make install
```

Memasang pixiewps:

```
cd /tmp && git clone https://github.com/wiire-a/pixiewps.git
cd pixiewps && make
sudo make install
```

Memasang reaver:

```
cd /tmp && git clone https://github.com/t6x/reaver-wps-fork-t6x
cd reaver-wps-fork-t6x*
cd src
./configure
make
sudo make install
```

Lalu pasang Wifite:

```
git clone https://github.com/derv82/wifite2.git
cd wifite2
sudo python3 setup.py install
```

Setelah semua terpasang, kita lanjut ke pengujian. Pertama, hentikan proses yang bisa mengganggu (seperti NetworkManager), lalu aktifkan *monitor mode* pada adapter (misalnya `wlan0`):

```
sudo airmon-ng check kill
sudo airmon-ng start wlan0
```

Adapter dalam monitor mode biasanya berganti nama menjadi `wlan0mon`. Langkah ini sebenarnya opsional, karena Wifite bisa mengaktifkan monitor mode sendiri.

Jalankan Wifite:

```
sudo wifite
```

Wifite akan menampilkan daftar jaringan (SSID) di sekitar. Setelah jaringan milik kalian muncul, tekan **Ctrl+C**, lalu pilih nomor jaringan yang akan diuji.

[![](Screenshot_2020-10-20_08-58-35.png)](Screenshot_2020-10-20_08-58-35.png)

Selanjutnya tinggal menunggu proses pengujian selesai. Jika berhasil, password akan ditampilkan seperti ini:

[![](Screenshot_2020-10-20_08-59-35.png)](Screenshot_2020-10-20_08-59-35.png)

Setelah selesai, matikan monitor mode dan nyalakan kembali NetworkManager agar adapter bisa dipakai normal:

```
sudo airmon-ng stop wlan0mon
sudo systemctl start NetworkManager
```

[![](Screenshot_2020-10-20_09-00-57.png)](Screenshot_2020-10-20_09-00-57.png)

Untuk melihat daftar password yang berhasil dipecahkan sebelumnya:

```
wifite --cracked
```

[![](Screenshot_2020-10-20_09-00-22.png)](Screenshot_2020-10-20_09-00-22.png)

## Cara melindungi jaringan Wi-Fi

- **Matikan WPS** di router. Serangan PIN WPS bisa berhasil terlepas dari seberapa kuat password Wi-Fi.
- Gunakan **WPA3**, atau minimal WPA2 dengan password panjang dan acak (bukan kata di kamus, nama tempat, atau nomor telepon). Serangan *handshake* dan PMKID hanya berhasil jika password ada di wordlist penyerang.
- Perbarui firmware router secara berkala dan ganti password admin bawaannya.
- Untuk usaha seperti kafe, pisahkan jaringan tamu dari jaringan kasir dan perangkat internal.
