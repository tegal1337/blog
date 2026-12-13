---
title: Atribut Pemrograman Bahasa C++ | Tegal1337
date: '2019-08-31T08:18:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /atribut-pemrograman-bahasa-c-tegal1337/
author: Danang Avan Maulana
categories:
- Cpp
tags: []
description: Belajar atribut dasar pemrograman C++, yaitu komentar, pengenal (identifier), konstanta, variabel, dan tipe data, lengkap dengan contoh benar dan salah.
wp_id: 2684
authors:
- dalpan
---

[![](Atribute-Pemrograman-C-2B-2B-defeb9.png)](Atribute-Pemrograman-C-2B-2B-defeb9.png)

Sebelumnya kita sudah belajar tentang [Fungsi dan Struktur Dasar Bahasa C++](/fungsi-dan-struktur-dasar-pemrograman-bahasa-c-tegal1337/). Sekarang kita lanjut ke atribut-atribut yang dipakai dalam bahasa C++.

## 1. Komentar

Komentar adalah catatan di dalam kode yang tidak ikut diproses saat kompilasi. Komentar sangat penting sebagai dokumentasi, misalnya ketika suatu saat program perlu diubah.

Komentar satu baris menggunakan tanda `//`. Semua teks setelah `//` sampai akhir baris diabaikan oleh compiler.

```cpp
// Program ini dibuat pada tahun 2019
int luas; // deklarasi variabel luas
```

Untuk komentar satu baris atau lebih, gunakan `/* ... */`:

```cpp
/* Program dibuat pada tahun 2019,
   saat saya masih kuliah semester 3 */
int /* bertipe data integer */ luas;
```

## 2. Pengenal (identifier)

Pengenal adalah nama yang kita berikan agar dikenali compiler, misalnya nama variabel, konstanta, fungsi, kelas, template, atau namespace.

Aturan penulisan pengenal:

- **C++ bersifat case sensitive.** `Luas` dan `luas` dianggap dua nama yang berbeda.
- **Tidak boleh diawali angka.** Angka boleh dipakai setelah huruf atau garis bawah.

  ```cpp
  int gaji;       // benar
  int gajike13;   // benar
  int 2006;       // salah, seluruhnya angka
  int 2kali;      // salah, diawali angka
  ```

- **Tidak boleh mengandung spasi.**

  ```cpp
  int tgllahir;   // benar
  int tgl_lahir;  // benar, garis bawah diperbolehkan
  int tgl lahir;  // salah, mengandung spasi
  ```

- **Tidak boleh mengandung tanda baca atau simbol** seperti `#`, `@`, `?`, `!`, `&`, atau `-`.

  ```cpp
  int tgllahir;   // benar
  int tgl&lahir;  // salah
  int tgl-lahir;  // salah
  ```

- **Tidak boleh memakai kata kunci (keyword)** C++.

  ```cpp
  int break;      // salah, break adalah keyword
  int while;      // salah, while adalah keyword
  int panjang;    // benar
  ```

## 3. Konstanta

Konstanta adalah pengenal yang nilainya tetap dan tidak bisa diubah selama program berjalan, misalnya nilai π (pi) yang selalu sekitar 3.14.

Ada dua cara membuat konstanta.

**Dengan preprocessor directive `#define`.** Perhatikan bahwa `#define` **tidak** diakhiri titik koma. Kalau diberi titik koma, titik koma itu ikut tersalin setiap kali nama konstanta dipakai dan bisa menimbulkan error.

```cpp
#define PI 3.14
#define MAX 1000
```

**Dengan kata kunci `const`** (cara yang lebih dianjurkan di C++, karena konstanta punya tipe data yang jelas):

```cpp
const double PI = 3.14;
const long MAX = 1000;
const char LAGI = 'Y';
```

## 4. Variabel

Variabel adalah pengenal yang nilainya bisa berubah selama program berjalan.

```cpp
int panjang;      // deklarasi variabel 'panjang' bertipe integer
int lebar, luas;  // deklarasi 'lebar' dan 'luas', keduanya integer
```

Variabel juga bisa langsung diberi nilai awal (inisialisasi):

```cpp
int panjang = 10;         // 'panjang' bernilai 10
double tunjangan = 1.25;  // 'tunjangan' bertipe double dengan nilai awal 1.25
```

## 5. Tipe data

Tipe data menentukan jenis nilai yang disimpan dan berapa banyak memori yang dipakai. Memilih tipe data yang tepat membuat program lebih efisien.

Tipe data dasar di C++:

- **Bilangan bulat (`int`, `long`, dan sejenisnya)** untuk angka tanpa koma, misalnya 21, 100, atau 1928.
- **Bilangan riil (`float`, `double`)** untuk angka pecahan, misalnya 21.67 atau 100.567.
- **Logika (`bool`)** yang hanya punya dua nilai, `true` dan `false`. Saat dikonversi ke angka, `true` bernilai 1 dan `false` bernilai 0, sedangkan angka selain 0 dianggap `true`.
- **Karakter dan teks.** Satu karakter memakai `char`, misalnya `'A'`. Untuk teks (kumpulan karakter), C++ modern memakai `std::string` dari header `<string>`. Gaya lama peninggalan C memakai `char*` atau array `char`.

Setelah memahami atribut pemrograman C++, selanjutnya kita akan membahas cara menampilkan teks, nilai konstanta, dan variabel ke layar.
