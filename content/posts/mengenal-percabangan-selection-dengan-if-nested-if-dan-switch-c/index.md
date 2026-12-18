---
title: Mengenal Percabangan (Selection) dengan IF, Nested IF, dan Switch | C++
date: '2019-10-27T17:23:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-percabangan-selection-dengan-if-nested-if-dan-switch-c/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Belajar percabangan di C++ dengan if, if-else, else if bertingkat (nested if), dan switch, lengkap dengan bentuk umum dan contoh program yang bisa langsung dikompilasi.
wp_id: 2678
authors:
- dalpan
---

Sebelumnya kita sudah belajar tentang [atribut yang digunakan dalam bahasa C++](/atribut-pemrograman-bahasa-c-tegal1337/). Sekarang kita lanjut ke percabangan (*selection*) dengan `if`, nested `if`, dan `switch`.

[![](IF_Nested-IF_dan_Switch_C-2B-2B_Tegal117-54fdd7.png)](IF_Nested-IF_dan_Switch_C-2B-2B_Tegal117-54fdd7.png)

Percabangan pasti ditemui saat membuat program. Percabangan adalah pemilihan statement yang akan dijalankan berdasarkan kondisi tertentu. Di C++ ada dua struktur untuk membuat percabangan, yaitu **`if`** dan **`switch`**.

Statement di dalam blok percabangan hanya dijalankan jika kondisinya terpenuhi (bernilai benar). Jika kondisinya tidak terpenuhi (bernilai salah), statement tersebut dilewati.

## Struktur satu kondisi

Hanya ada satu ekspresi yang diperiksa:

```cpp
// Jika ada lebih dari satu statement
if (kondisi) {
    statement1;
    statement2;
}

// Jika hanya satu statement
if (kondisi) statement;
```

Contoh program:

```cpp
#include <iostream>
using namespace std;

int main() {
    int nilai;
    cout << "Masukkan nilai: ";
    cin >> nilai;

    if (nilai > 60) {
        cout << "Selamat, Anda lulus..." << endl;
    }
    return 0;
}
```

## Struktur dua kondisi (if-else)

Ada blok tambahan, `else`, yang dijalankan ketika kondisi **tidak** terpenuhi:

```cpp
if (kondisi) {
    statement_jika_kondisi_terpenuhi;
} else {
    statement_jika_kondisi_tidak_terpenuhi;
}
```

Contoh:

```cpp
if (nilai > 60) {
    cout << "Selamat, Anda lulus..." << endl;
} else {
    cout << "Maaf, Anda belum lulus." << endl;
}
```

## Nested if (else if)

Struktur ini perluasan dari dua kondisi di atas, dengan menambahkan satu atau lebih kondisi lain. Kondisi diperiksa berurutan dari atas, dan hanya blok pertama yang kondisinya benar yang dijalankan.

```cpp
if (kondisi1) {
    statement_jika_kondisi1_terpenuhi;
} else if (kondisi2) {
    statement_jika_kondisi2_terpenuhi;
} else if (kondisi3) {
    statement_jika_kondisi3_terpenuhi;
} else {
    statement_jika_semua_kondisi_tidak_terpenuhi;
}
```

Contoh program:

```cpp
#include <iostream>
using namespace std;

int main() {
    int angka;
    cout << "Masukkan angka: ";
    cin >> angka;

    if (angka == 0) {
        cout << "Ini adalah bilangan 0" << endl;
    } else if (angka % 2 == 0) {
        cout << "Ini adalah bilangan genap" << endl;
    } else {
        cout << "Ini adalah bilangan ganjil" << endl;
    }
    return 0;
}
```

## Switch

Bentuk umum percabangan dengan `switch`:

```cpp
switch (ekspresi) {
    case nilai_konstanta1:
        statement;
        break;
    case nilai_konstanta2:
        statement;
        break;
    case nilai_konstanta3:
        statement;
        break;
    default:
        statement_alternatif;
}
```

Catatan:

- Ekspresi pada `switch` harus bertipe bilangan bulat atau karakter (termasuk `enum`), tidak bisa `float` atau string.
- Jangan lupa `break`. Tanpa `break`, program akan terus menjalankan `case` di bawahnya (*fall through*).
- `default` dijalankan jika tidak ada `case` yang cocok.

Contoh program:

```cpp
#include <iostream>
using namespace std;

int main() {
    int hari;
    cout << "Masukkan nomor hari (1-7): ";
    cin >> hari;

    switch (hari) {
        case 1: cout << "Senin" << endl; break;
        case 2: cout << "Selasa" << endl; break;
        case 3: cout << "Rabu" << endl; break;
        case 4: cout << "Kamis" << endl; break;
        case 5: cout << "Jumat" << endl; break;
        case 6:
        case 7: cout << "Akhir pekan" << endl; break;
        default: cout << "Nomor hari tidak valid" << endl;
    }
    return 0;
}
```

Perhatikan `case 6` yang sengaja tidak diberi `break`, sehingga angka 6 dan 7 sama-sama menampilkan "Akhir pekan".

Contoh `switch` yang lebih panjang ada di artikel [Menghitung Suhu, Belanja, dan Volume Bola dengan Pernyataan Switch](/menghitung-suhu-belanja-dan-volume-bola-pernyataan-switch-c/).

Setelah mempelajari percabangan, selanjutnya kita akan membahas [perulangan (looping) di C++](/mengenal-perulangan-looping-pada-c-tegal1337/).
