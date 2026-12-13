---
title: Tutorial SQL Injection dengan LOAD_FILE dan INTO OUTFILE
date: '2018-04-22T11:16:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-sql-injection-simple-loadfile-dan-into-outfile/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: Cara kerja LOAD_FILE() dan SELECT ... INTO OUTFILE pada SQL injection MySQL, syarat privilege FILE dan secure_file_priv, contoh payload untuk lab, serta cara mencegahnya.
wp_id: 3953
cover:
  image: sqli-1.jpg
  alt: Tutorial SQL Injection Simple LoadFile Dan Into OutFile
  relative: true
authors:
- dalpan
---

Kali ini saya membahas dua fungsi MySQL yang sering dipakai dalam eksploitasi SQL injection lanjutan: `LOAD_FILE()` dan `SELECT ... INTO OUTFILE`. Tutorial ini mengasumsikan kalian sudah paham dasar UNION-based SQL injection.

[![](sqli-1.jpg)](sqli-1.jpg)

> **Penting:** praktikkan hanya di lab sendiri (misalnya DVWA, sqli-labs, atau VM yang kalian bangun) atau pada sistem yang sudah memberi izin tertulis. Mengakses atau menulis file di server orang lain tanpa izin adalah tindak pidana.

## Apa itu LOAD_FILE dan INTO OUTFILE?

Menurut dokumentasi MySQL:

- **`LOAD_FILE('file')`** membaca sebuah file di server database dan mengembalikan isinya sebagai string.
- **`SELECT ... INTO OUTFILE 'file'`** menulis hasil query ke sebuah file di server database. File tujuan **tidak boleh sudah ada**, sehingga fungsi ini tidak bisa menimpa file seperti `/etc/passwd`.

Keduanya hanya bisa dipakai bila:

1. akun database yang dipakai aplikasi punya privilege **`FILE`**;
2. variabel **`secure_file_priv`** mengizinkannya. Di MySQL dan MariaDB modern, nilai bawaannya sering membatasi baca/tulis hanya ke satu folder tertentu, atau mematikannya sama sekali (`NULL`);
3. proses MySQL punya izin sistem operasi untuk membaca atau menulis lokasi tersebut.

Jadi di banyak server modern, teknik ini tidak langsung berhasil. Justru di situ nilai belajarnya: kita paham kenapa konfigurasi tersebut penting.

## Langkah 1: Cek user dan privilege FILE

Contoh URL rentan di lab, dengan kolom ke-2 yang ditampilkan di halaman:

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT 1,current_user(),3,4-- -
```

Kalau nama user database muncul di halaman, cek apakah user tersebut punya privilege FILE. Cara yang tidak butuh akses ke tabel `mysql.user`:

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT 1,group_concat(grantee,0x3a,privilege_type),3,4 FROM information_schema.user_privileges-- -
```

Kalau akun punya akses ke tabel `mysql.user`, bisa juga seperti ini (perhatikan pemisahnya koma, bukan titik):

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT 1,group_concat(user,0x3a,file_priv),3,4 FROM mysql.user-- -
```

Hasilnya berformat `nama_user:Y` atau `nama_user:N`. Nilai `Y` berarti punya privilege FILE.

Lalu cek batasan direktorinya:

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT 1,@@secure_file_priv,3,4-- -
```

String kosong berarti tidak dibatasi. Sebuah path berarti hanya folder itu yang boleh dipakai. `NULL` berarti fitur baca/tulis file dimatikan.

## Langkah 2: Membaca file dengan LOAD_FILE

Sintaksnya `LOAD_FILE('path')`. Contoh membaca `/etc/passwd`:

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT 1,LOAD_FILE('/etc/passwd'),3,4-- -
```

Isi file akan muncul di posisi kolom ke-2. Kalau hasilnya `NULL`, kemungkinan file tidak ada, user tidak punya privilege, ukurannya melebihi `max_allowed_packet`, atau dibatasi `secure_file_priv`.

Kalau aplikasi memfilter tanda kutip, path bisa ditulis dalam bentuk heksadesimal (diawali `0x`, tanpa spasi) atau dengan `CHAR()`:

```sql
LOAD_FILE(0x2f6574632f706173737764)
LOAD_FILE(CHAR(47,101,116,99,47,112,97,115,115,119,100))
```

Keduanya sama dengan `LOAD_FILE('/etc/passwd')`. Untuk konversi teks ke hex atau char, bisa pakai [CyberChef](https://gchq.github.io/CyberChef/).

## Langkah 3: Menulis file dengan INTO OUTFILE

Sintaksnya `... INTO OUTFILE 'path'`, dan bagian ini harus berada di akhir query. Contoh menulis teks `testing` ke file `test.txt` di folder web lab:

```text
http://lab.local/index.php?id=-1 UNION ALL SELECT null,'testing',null,null INTO OUTFILE '/var/www/html/test.txt'-- -
```

Beberapa catatan:

- Ganti kolom lain dengan `null`. Kalau tidak, angka-angka kolom itu ikut tertulis di file.
- Nama file **tidak bisa** ditulis dalam hex atau `CHAR()`. Path harus berupa string dalam tanda kutip, sehingga teknik ini gagal bila aplikasi meng-escape tanda kutip.
- Isi file boleh ditulis dalam hex, misalnya untuk teks yang mengandung baris baru.
- Path harus bisa ditulis oleh proses MySQL. Agar file bisa dibuka lewat browser, file harus berada di dalam *document root* web server.

Jika halaman tampil normal tanpa error, cek apakah file berhasil dibuat di `http://lab.local/test.txt`.

## Cara mencegahnya

- Gunakan **prepared statement / parameterized query** di semua query. Ini menutup akar masalahnya, yaitu SQL injection itu sendiri.
- **Jangan beri privilege `FILE`** ke akun database yang dipakai aplikasi web.
- Biarkan **`secure_file_priv`** membatasi atau mematikan baca/tulis file.
- Jalankan database dan web server dengan akun OS yang berbeda, dan jangan izinkan MySQL menulis ke *document root*.

Semoga bermanfaat untuk belajar.
