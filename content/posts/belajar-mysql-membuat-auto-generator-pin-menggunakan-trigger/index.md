---
title: 'Belajar MySQL: Membuat Auto Generator PIN Menggunakan Trigger'
date: '2020-06-11T15:01:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /belajar-mysql-membuat-auto-generator-pin-menggunakan-trigger/
author: Danang Avan Maulana
categories:
- Basis Data
- MYSQL
- Tutorial
tags: []
description: Pengertian trigger di MySQL, jenis-jenis event BEFORE/AFTER INSERT, UPDATE, dan DELETE, serta contoh trigger untuk mengisi kolom PIN secara otomatis.
wp_id: 2650
cover:
  image: 628.jpg
  alt: 'Belajar MySQL : Membuat Auto Generator PIN menggunakan Trigger'
  relative: true
authors:
- dalpan
---

[![](628.jpg)](https://www.freepik.com/vectors/abstract)

Sebelumnya kita sudah mempelajari [SQL multitable dan subquery](/belajar-mysql-mengenal-sql-multitable-dan-subquery/). Kali ini kita lanjut ke **trigger**.

## Apa itu trigger?

**Trigger** adalah blok kode SQL yang tersimpan di database dan dijalankan **otomatis** setiap kali terjadi perubahan data pada sebuah tabel, yaitu saat `INSERT`, `UPDATE`, atau `DELETE`. Berbeda dengan *stored procedure* yang dipanggil manual, trigger berjalan sendiri ketika event-nya terjadi.

Event yang bisa dipakai di MySQL:

- `BEFORE INSERT`: dijalankan sebelum data dimasukkan ke tabel.
- `AFTER INSERT`: dijalankan setelah data masuk ke tabel.
- `BEFORE UPDATE`: dijalankan sebelum data diperbarui.
- `AFTER UPDATE`: dijalankan setelah data diperbarui.
- `BEFORE DELETE`: dijalankan sebelum data dihapus.
- `AFTER DELETE`: dijalankan setelah data dihapus.

Di dalam trigger, kita bisa mengakses nilai baris dengan `NEW.nama_kolom` (data baru, untuk INSERT dan UPDATE) dan `OLD.nama_kolom` (data lama, untuk UPDATE dan DELETE). Pada trigger `BEFORE`, nilai `NEW` bahkan bisa diubah sebelum disimpan.

Bentuk umum trigger:

```sql
DELIMITER $$
CREATE TRIGGER nama_trigger
{BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON nama_tabel
FOR EACH ROW
BEGIN
    -- perintah SQL
END$$
DELIMITER ;
```

`DELIMITER` perlu diganti sementara (misalnya ke `$$`) supaya titik koma di dalam `BEGIN ... END` tidak dianggap akhir perintah `CREATE TRIGGER`. Di phpMyAdmin, bagian ini diatur lewat kolom *Delimiter*.

## Contoh: mengisi PIN otomatis

**1.** Buat database `db_user`.

**2.** Buat tabel `nama_user`:

```sql
CREATE TABLE nama_user (
    id   INT AUTO_INCREMENT PRIMARY KEY,
    pin  CHAR(4),
    nama VARCHAR(100),
    nim  VARCHAR(20)
);
```

**3.** Buat trigger. Di phpMyAdmin bisa lewat tab **Triggers → Add trigger**, atau jalankan query berikut:

```sql
DELIMITER $$
CREATE TRIGGER pin_generator
BEFORE INSERT ON nama_user
FOR EACH ROW
BEGIN
    SET NEW.pin = LPAD(FLOOR(RAND() * 10000), 4, '0');
END$$
DELIMITER ;
```

Trigger ini membuat angka acak 0 sampai 9999, lalu menambahkan nol di depan agar selalu 4 digit (misalnya `0427`).

**4.** Uji dengan memasukkan satu data. Kolom `pin` tidak perlu diisi, karena otomatis dibuat oleh trigger.

```sql
INSERT INTO nama_user (nama, nim) VALUES ('Nama Mahasiswa', '1234567890');
SELECT * FROM nama_user;
```

**5.** Hasilnya, kolom `pin` sudah terisi otomatis.

> **Catatan pembaruan:** versi awal artikel ini membuat PIN dari jam dan menit saat data dimasukkan (`CURTIME() + 0`). Cara itu mudah ditebak, karena siapa pun yang tahu kapan data dibuat bisa menebak PIN-nya. Di MySQL dengan *strict mode*, nilai yang lebih panjang dari ukuran kolom juga akan menimbulkan error, bukan dipotong.
>
> Fungsi `RAND()` di contoh di atas pun bukan pembangkit angka acak yang aman secara kriptografis. Untuk PIN atau token yang dipakai sebagai pengaman sungguhan, buat di sisi aplikasi dengan fungsi acak yang aman (misalnya `random_int()` di PHP atau modul `secrets` di Python), dan simpan dalam bentuk *hash*, bukan teks biasa.
