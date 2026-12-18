---
title: Tutorial Routing dengan Satu Router Menggunakan Cisco Packet Tracer
date: '2019-10-28T14:01:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-routing-dengan-satu-router-menggunakan-cisco-packet-tracer/
author: Danang Avan Maulana
categories:
- Network
- Routing
- Tutorial
tags: []
description: Cara menghubungkan dua jaringan berbeda dengan satu router di Cisco Packet Tracer, plus pengertian routing statis serta kelebihan dan kekurangannya.
wp_id: 2677
authors:
- dalpan
---

Kali ini saya tidak membahas web atau [pemrograman](/atribut-pemrograman-bahasa-c-tegal1337/), melainkan jaringan komputer, yang juga salah satu mata kuliah saya. Topiknya: **routing dengan satu router menggunakan Cisco Packet Tracer**.

## Apa itu routing?

**Routing** adalah proses memilih jalur untuk mengirim paket data dari satu jaringan ke jaringan lain. Perangkat yang melakukannya disebut **router**. Router menyimpan **tabel routing**, yaitu daftar jaringan tujuan dan ke mana paket harus diteruskan untuk mencapainya.

Isi tabel routing bisa berasal dari tiga sumber:

- **Directly connected**, yaitu jaringan yang terhubung langsung ke interface router. Router otomatis mengenalinya begitu interface diberi alamat IP dan diaktifkan.
- **Routing statis**, yaitu rute yang ditulis manual oleh admin jaringan dengan perintah `ip route`.
- **Routing dinamis**, yaitu rute yang dipelajari otomatis dari router lain lewat protokol seperti RIP, OSPF, atau EIGRP.

### Routing statis

Ciri-ciri routing statis:

- jalur ditentukan sendiri oleh admin jaringan;
- tabel routing diisi secara manual;
- biasanya dipakai untuk jaringan berskala kecil atau rute yang jarang berubah.

Parameter utama sebuah rute statis di Cisco:

- **Network tujuan dan subnet mask**, misalnya `192.168.3.0 255.255.255.0`. Rute `0.0.0.0 0.0.0.0` disebut *default route*, yang dipakai untuk semua tujuan yang tidak ada di tabel.
- **Next hop**, yaitu alamat IP router berikutnya, atau **exit interface**, yaitu interface tempat paket dikeluarkan.
- **Administrative distance** (0 sampai 255), yaitu tingkat kepercayaan terhadap sebuah sumber rute. Semakin kecil, semakin diutamakan. Rute statis bawaannya bernilai 1.

**Kelebihan routing statis:**

- Tidak membebani prosesor router.
- Tidak ada *bandwidth* yang terpakai untuk bertukar informasi routing antar-router.
- Lebih terkendali, karena router tidak menerima informasi rute dari router lain. Ini menutup risiko serangan yang menyuntikkan rute palsu lewat protokol routing dinamis.

**Kekurangan routing statis:**

- Admin harus mengetahui seluruh jaringan yang ada di setiap router.
- Kurang cocok untuk jaringan besar.
- Pengelolaannya merepotkan jika routernya banyak, karena semuanya dikonfigurasi manual.
- Rawan salah ketik, dan tidak otomatis mencari jalur lain ketika sebuah jalur putus.

## Praktik: menghubungkan dua jaringan dengan satu router

Dalam topologi ini, kedua jaringan terhubung langsung ke router yang sama. Router sudah otomatis tahu kedua jaringan tersebut (*directly connected*), jadi **tidak perlu** menulis rute statis. Rute statis baru dibutuhkan ketika ada jaringan di balik router lain.

Bahan yang disiapkan:

1. Cisco Packet Tracer
2. 4 buah PC
3. 2 buah switch
4. 1 buah router

### 1. Membuat topologi

Susun perangkat dan tentukan alamat IP masing-masing. Pada gambar di bawah, kabel belum berwarna hijau karena konfigurasi belum dilakukan.

[![](Routing1-faff05.jpg)](Routing1-faff05.jpg)

Keterangan:

- 4 buah PC
- 2 buah switch (pilih jenis **Switch-PT**)
- 1 buah router (pilih jenis **Router-PT**)
- Semua dihubungkan dengan kabel **straight-through**

Atur alamat IP setiap PC:

[![](Routing2-c4b7e2.jpg)](Routing2-c4b7e2.jpg)

- PC0 = 192.168.1.1
- PC1 = 192.168.1.2
- PC2 = 192.168.2.1
- PC3 = 192.168.2.2
- Subnet mask semuanya 255.255.255.0

### 2. Konfigurasi router

Klik router, pilih tab **CLI**, lalu konfigurasikan seperti berikut.

Interface yang terhubung ke switch 1:

[![](Routing3-f27661.jpg)](Routing3-f27661.jpg)

```text
Router>enable
Router#configure terminal
Router(config)#interface fa0/0
Router(config-if)#ip address 192.168.1.254 255.255.255.0
Router(config-if)#no shutdown
Router(config-if)#exit
```

Interface yang terhubung ke switch 2:

[![](Routing4-52ddc1.jpg)](Routing4-52ddc1.jpg)

```text
Router(config)#interface fa1/0
Router(config-if)#ip address 192.168.2.254 255.255.255.0
Router(config-if)#no shutdown
Router(config-if)#end
```

Cek tabel routing dengan `show ip route`. Kedua jaringan akan muncul dengan kode `C` (*connected*).

### 3. Mengatur default gateway

Sampai di sini semua koneksi sudah berwarna hijau. Tapi agar PC di satu jaringan bisa berkomunikasi dengan PC di jaringan lain, setiap PC perlu tahu ke mana mengirim paket untuk jaringan di luar jaringannya sendiri. Caranya dengan mengisi **Default Gateway** di setiap PC dengan alamat IP interface router di jaringan masing-masing:

[![](Routing5-5fdc08.jpg)](Routing5-5fdc08.jpg)

- PC0 = 192.168.1.254
- PC1 = 192.168.1.254
- PC2 = 192.168.2.254
- PC3 = 192.168.2.254

### 4. Uji koneksi

Uji dengan perintah `ping`. Contoh dari PC0 ke PC3:

```text
ping 192.168.2.2
```

[![](Routing6-c16d34.jpg)](Routing6-c16d34.jpg)

Jika ada balasan (*reply*), kedua jaringan sudah terhubung. Balasan pertama kadang *timeout* karena router masih memproses ARP, dan itu wajar.

Konfigurasinya tidak terlalu rumit, asalkan kita mau membaca dan memahami langkahnya, dan mengulang praktik kalau belum paham.
