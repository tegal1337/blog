---
title: 'Belajar MySQL: Mengenal SQL Multitable dan Subquery'
date: '2020-05-03T12:56:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /belajar-mysql-mengenal-sql-multitable-dan-subquery/
author: Danang Avan Maulana
categories:
- Basis Data
- MYSQL
tags: []
description: Belajar menggabungkan beberapa tabel di MySQL dengan INNER JOIN, LEFT JOIN, RIGHT JOIN, dan implicit join, lalu memakai subquery dengan IN, EXISTS, ANY, dan ALL.
wp_id: 2653
authors:
- dalpan
---

Dalam sebuah DBMS seperti MySQL, satu database biasanya terdiri dari beberapa tabel yang saling berhubungan (berelasi). Relasi antartabel bisa berupa *one-to-one* (1-1), *one-to-many* (1-M), atau *many-to-many* (M-N). Untuk menggabungkan dua tabel atau lebih dalam satu query, kita memakai **JOIN**.

Contoh di artikel ini memakai skema toko sederhana seperti pada gambar berikut:

[![](sql1-f6618d.png)](sql1-f6618d.png)

Dari skema tersebut, saya hanya memakai beberapa tabel. Contoh datanya:

Tabel `barang`:

```text
+-----------+-------------+-------------+---------+------+
| id_barang | id_kategori | nama_barang | harga   | stok |
+-----------+-------------+-------------+---------+------+
|         1 |           1 | RAM         |  230000 |    4 |
|         2 |           1 | Mainboard   | 1250000 |    7 |
|         3 |           1 | Mouse       |   80000 |    6 |
|         4 |           3 | Mousepad    |   35000 |    3 |
|         5 |           3 | Keyboard    |   80000 |    5 |
+-----------+-------------+-------------+---------+------+
```

Tabel `pelanggan`:

```text
+--------------+---------+-------------------+
| id_pelanggan | nama    | email             |
+--------------+---------+-------------------+
|            1 | Alfa    | alfa@yahoo.com    |
|            2 | Beta    | beta@yahoo.com    |
|            3 | Charlie | charlie@gmail.com |
|            4 | Delta   | delta@gmail.com   |
+--------------+---------+-------------------+
```

Tabel `penjualan`:

```text
+--------------+--------------+---------------+-----------------+
| id_transaksi | id_pelanggan | tgl_transaksi | total_transaksi |
+--------------+--------------+---------------+-----------------+
|            1 |            1 | 2017-02-22    |          230000 |
|            2 |            3 | 2017-02-22    |          195000 |
|            3 |            2 | 2017-01-01    |         1710000 |
|            4 |            1 | 2017-02-04    |          310000 |
|            5 |         NULL | 2017-02-10    |           80000 |
+--------------+--------------+---------------+-----------------+
```

Perhatikan bahwa pelanggan Delta belum pernah bertransaksi, dan transaksi nomor 5 tidak punya data pelanggan.

## I. JOIN di MySQL

Ada tiga bentuk JOIN yang umum dipakai di MySQL: **INNER JOIN**, **LEFT (OUTER) JOIN**, dan **RIGHT (OUTER) JOIN**. Format penulisannya:

```sql
SELECT nama_kolom
FROM tabel1
[INNER | LEFT | RIGHT] JOIN tabel2 ON kondisi;
```

Jika nama kolom penghubungnya sama di kedua tabel, kondisi bisa ditulis dengan `USING`:

```sql
SELECT nama_kolom
FROM tabel1
[INNER | LEFT | RIGHT] JOIN tabel2 USING (nama_kolom);
```

### INNER JOIN

INNER JOIN hanya menampilkan baris yang punya pasangan di **kedua** tabel. Contoh: menampilkan pelanggan yang pernah bertransaksi.

```sql
SELECT pl.id_pelanggan, nama, tgl_transaksi, total_transaksi
FROM pelanggan pl
JOIN penjualan pn ON pl.id_pelanggan = pn.id_pelanggan;
```

Dengan `USING`:

```sql
SELECT id_pelanggan, nama, tgl_transaksi, total_transaksi
FROM pelanggan
JOIN penjualan USING (id_pelanggan);
```

Hasil:

```text
+--------------+---------+---------------+-----------------+
| id_pelanggan | nama    | tgl_transaksi | total_transaksi |
+--------------+---------+---------------+-----------------+
|            1 | Alfa    | 2017-02-22    |          230000 |
|            3 | Charlie | 2017-02-22    |          195000 |
|            2 | Beta    | 2017-01-01    |         1710000 |
|            1 | Alfa    | 2017-02-04    |          310000 |
+--------------+---------+---------------+-----------------+
```

Delta tidak muncul karena tidak punya transaksi, dan transaksi nomor 5 tidak muncul karena tidak punya pelanggan.

Catatan: `JOIN` tanpa keterangan sama dengan `INNER JOIN`. Ini berbeda dengan `CROSS JOIN`, yang menggabungkan **setiap** baris tabel pertama dengan **setiap** baris tabel kedua tanpa kondisi.

### LEFT JOIN

Pada LEFT JOIN, **semua** baris tabel sebelah kiri ditampilkan. Data dari tabel kanan ikut ditampilkan jika ada pasangannya; jika tidak, kolomnya bernilai `NULL`.

Contoh: tampilkan semua pelanggan beserta transaksinya, termasuk yang belum pernah bertransaksi.

```sql
SELECT id_pelanggan, nama, tgl_transaksi, total_transaksi
FROM pelanggan
LEFT JOIN penjualan USING (id_pelanggan);
```

Hasil:

```text
+--------------+---------+---------------+-----------------+
| id_pelanggan | nama    | tgl_transaksi | total_transaksi |
+--------------+---------+---------------+-----------------+
|            1 | Alfa    | 2017-02-22    |          230000 |
|            3 | Charlie | 2017-02-22    |          195000 |
|            2 | Beta    | 2017-01-01    |         1710000 |
|            1 | Alfa    | 2017-02-04    |          310000 |
|            4 | Delta   | NULL          |            NULL |
+--------------+---------+---------------+-----------------+
```

### RIGHT JOIN

Kebalikan dari LEFT JOIN: **semua** baris tabel sebelah kanan ditampilkan, sedangkan data tabel kiri hanya muncul jika ada pasangannya.

Contoh: tampilkan semua transaksi beserta data pelanggannya.

```sql
SELECT pl.id_pelanggan, nama, id_transaksi, tgl_transaksi, total_transaksi
FROM pelanggan pl
RIGHT JOIN penjualan pn ON pl.id_pelanggan = pn.id_pelanggan
ORDER BY id_transaksi;
```

Hasil:

```text
+--------------+---------+--------------+---------------+-----------------+
| id_pelanggan | nama    | id_transaksi | tgl_transaksi | total_transaksi |
+--------------+---------+--------------+---------------+-----------------+
|            1 | Alfa    |            1 | 2017-02-22    |          230000 |
|            3 | Charlie |            2 | 2017-02-22    |          195000 |
|            2 | Beta    |            3 | 2017-01-01    |         1710000 |
|            1 | Alfa    |            4 | 2017-02-04    |          310000 |
|         NULL | NULL    |            5 | 2017-02-10    |           80000 |
+--------------+---------+--------------+---------------+-----------------+
```

### Implicit join

Selain dengan klausa JOIN, tabel juga bisa digabungkan dengan menuliskan beberapa tabel di `FROM` dan mendefinisikan relasinya di `WHERE`. Cara ini disebut *implicit join*, dan hasilnya sama dengan INNER JOIN.

```sql
SELECT pl.id_pelanggan, nama, id_transaksi, tgl_transaksi, total_transaksi
FROM pelanggan pl, penjualan pn
WHERE pl.id_pelanggan = pn.id_pelanggan;
```

Pada klausa JOIN, relasi antartabel ditulis di `ON` atau `USING`, sedangkan filter data ditulis di `WHERE`:

```sql
SELECT id_pelanggan, nama, id_transaksi, tgl_transaksi, total_transaksi
FROM pelanggan
LEFT JOIN penjualan USING (id_pelanggan)
WHERE id_pelanggan IN (1, 2);
```

Pada implicit join, relasi dan filter sama-sama ditulis di `WHERE`:

```sql
SELECT pl.id_pelanggan, nama, id_transaksi, tgl_transaksi, total_transaksi
FROM pelanggan pl, penjualan pn
WHERE pl.id_pelanggan = pn.id_pelanggan
  AND pl.id_pelanggan IN (1, 2);
```

Penulisan dengan klausa JOIN lebih dianjurkan karena lebih jelas memisahkan relasi dan filter, dan mengurangi risiko lupa menulis kondisi relasi (yang akan menghasilkan CROSS JOIN tanpa sengaja).

## II. Subquery

**Subquery** adalah perintah `SELECT` yang berada di dalam perintah SQL lain. Subquery berguna ketika kondisi yang kita butuhkan bergantung pada data lain di database.

Kegunaan subquery dalam memanipulasi data:

- menyalin data dari satu tabel ke tabel lain;
- mengambil data dari tabel lain untuk dipakai sebagai kondisi;
- memperbarui (*update*) tabel berdasarkan data dari tabel lain;
- menghapus baris dari satu tabel berdasarkan data di tabel lain.

Sintaks umum:

```sql
SELECT daftar_kolom
FROM tabel
WHERE ekspresi operator (SELECT daftar_kolom FROM tabel);
```

### Single-row subquery

Subquery yang hanya menghasilkan satu baris. Operator pembanding yang dipakai: `=`, `>`, `>=`, `<`, `<=`, atau `<>`.

Contoh: tampilkan barang yang harganya di atas rata-rata.

```sql
SELECT nama_barang, harga
FROM barang
WHERE harga > (SELECT AVG(harga) FROM barang);
```

### Multiple-row subquery

Subquery yang menghasilkan lebih dari satu baris. Operator yang dipakai adalah `IN`, `ANY`, atau `ALL`.

Contoh dengan `IN`: tampilkan pelanggan yang pernah bertransaksi di atas 200.000.

```sql
SELECT nama, email
FROM pelanggan
WHERE id_pelanggan IN (
    SELECT id_pelanggan FROM penjualan WHERE total_transaksi > 200000
);
```

### Operator EXISTS dan NOT EXISTS

`EXISTS` bernilai TRUE jika subquery menghasilkan minimal satu baris, dan FALSE jika hasilnya kosong. `NOT EXISTS` adalah kebalikannya. Karena hanya memeriksa ada atau tidaknya baris, isi kolom yang di-SELECT di subquery tidak berpengaruh.

Contoh: tampilkan pelanggan yang belum pernah bertransaksi.

```sql
SELECT nama
FROM pelanggan p
WHERE NOT EXISTS (
    SELECT 1 FROM penjualan pn WHERE pn.id_pelanggan = p.id_pelanggan
);
```

Hasilnya: Delta.

### Operator ANY (SOME)

`ANY` (atau `SOME`) bernilai benar jika perbandingan benar untuk **salah satu** nilai hasil subquery. Biasanya dipakai dengan operator selain `=`, karena `= ANY` sama saja dengan `IN`, dan `IN` lebih mudah dipahami.

Contoh: tampilkan barang yang harganya bukan yang paling murah.

```sql
SELECT nama_barang, harga
FROM barang
WHERE harga > ANY (SELECT harga FROM barang);
```

### Operator ALL

`ALL` bernilai benar jika perbandingan benar untuk **semua** nilai hasil subquery.

Contoh: tampilkan barang yang lebih murah dari semua barang di kategori 1.

```sql
SELECT nama_barang, harga
FROM barang
WHERE harga < ALL (SELECT harga FROM barang WHERE id_kategori = 1);
```

Hasilnya: Mousepad, karena harganya lebih rendah dari RAM, Mainboard, dan Mouse.
