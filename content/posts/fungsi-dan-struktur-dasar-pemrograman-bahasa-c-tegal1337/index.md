---
title: Fungsi dan Struktur Dasar Pemrograman Bahasa C++ | Tegal1337
date: '2019-08-31T08:02:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /fungsi-dan-struktur-dasar-pemrograman-bahasa-c-tegal1337/
author: Danang Avan Maulana
categories:
- Cpp
tags: []
description: Sejarah singkat bahasa C dan C++, pengertian fungsi, dan struktur dasar program C++, mulai dari preprocessor directive
wp_id: 2685
authors:
- dalpan
---

[![](Fungsi-dan-Struktur-Dasar-C-2B-2B-b81ee0.png)](Fungsi-dan-Struktur-Dasar-C-2B-2B-b81ee0.png)

Bahasa pemrograman **C** awalnya dikembangkan oleh Dennis Ritchie di Bell Labs untuk membangun sistem operasi Unix. Bahasa C merupakan pengembangan dari bahasa-bahasa sebelumnya, yaitu ALGOL 60, CPL, BCPL, dan B.

**C++** adalah bahasa terpisah yang dikembangkan oleh Bjarne Stroustrup sebagai perluasan dari C. C++ menambahkan dukungan **pemrograman berorientasi objek**, sehingga program besar lebih mudah disusun dan dikelola. Sebagian besar kode C tetap bisa dikompilasi sebagai C++.

Fasilitas penting di C++ adalah **class**, yang mendukung tiga konsep utama:

- **Enkapsulasi:** melindungi data dan fungsi di dalam class.
- **Pewarisan (inheritance):** class baru bisa mewarisi data dan fungsi dari class lain.
- **Polimorfisme (polymorphism):** satu nama fungsi bisa dipakai untuk beberapa perilaku berbeda.

## Fungsi dalam C++

Fungsi adalah subprogram yang ditulis untuk mengerjakan tugas tertentu, dan biasanya menghasilkan sebuah nilai. Saat dipakai, fungsi bisa dianggap sebagai **kotak hitam** (*black box*): kita cukup memberi parameter yang dibutuhkan, dan fungsi akan mengembalikan hasilnya tanpa kita perlu memikirkan isinya.

Program C++ bisa punya banyak fungsi, tapi minimal harus punya satu fungsi utama, yaitu `main()`. Program selalu mulai dijalankan dari `main()`. Ketika `main()` memanggil fungsi lain, program menjalankan fungsi tersebut, lalu kembali ke `main()` setelah fungsi itu selesai.

## Struktur dasar program C++

Program C++ biasanya diawali dengan **preprocessor directive**, yaitu perintah yang diawali tanda pagar (`#`). Yang paling sering dipakai adalah `#include`, untuk memasukkan *header file* berisi deklarasi fungsi dan class yang sudah disediakan.

Ada dua cara penulisan:

```cpp
#include <iostream>    // header standar, dicari di direktori sistem
#include "hitung.h"    // header buatan sendiri, dicari di folder project dulu
```

Catatan:

- Directive **tidak** diakhiri titik koma.
- Header standar C++ modern ditulis tanpa `.h`, misalnya `<iostream>`, bukan `<iostream.h>` yang sudah usang.
- Header dari bahasa C bisa dipakai dengan awalan `c`, misalnya `<cstdio>` untuk `stdio.h`.

Setelah directive, ditulis definisi fungsi. Fungsi `main()` **wajib** mengembalikan `int` menurut standar C++, jadi tulis `int main()`, bukan `void main()`. Isi fungsi selalu diapit kurung kurawal `{` dan `}`.

Struktur dasar program:

```cpp
#include <iostream>
using namespace std;

// deklarasi fungsi lain
int tambah(int a, int b);

int main() {
    // deklarasi variabel
    int hasil;

    // statement-statement
    hasil = tambah(2, 3);
    cout << "Hasil: " << hasil << endl;

    return 0;
}

int tambah(int a, int b) {
    return a + b;
}
```

Setelah memahami fungsi dan struktur dasar C++, selanjutnya kita akan belajar [atribut-atribut yang digunakan dalam C++](/atribut-pemrograman-bahasa-c-tegal1337/).
