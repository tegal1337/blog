---
title: Mengenal Array di C++ | Tegal1337
date: '2019-10-31T14:50:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-array-di-c-tegal1337/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Belajar array di C++, mulai dari pengertian, cara deklarasi, indeks yang dimulai dari nol, contoh program array satu dimensi, sampai array dua dimensi.
wp_id: 2676
authors:
- dalpan
---

Sebelumnya kita sudah belajar tentang [percabangan (selection) dengan IF, nested IF, dan switch di C++](/mengenal-percabangan-selection-dengan-if-nested-if-dan-switch-c/). Sekarang kita lanjut ke **array** di C++.

[![](mengenal-array-c-2B-2B-tegal1337-7ed848.png)](mengenal-array-c-2B-2B-tegal1337-7ed848.png)

## Apa itu array?

**Array** adalah variabel untuk menyimpan sekumpulan data dengan tipe yang sama. Setiap data menempati lokasi memori yang berurutan dan disebut **elemen array**. Setiap elemen diakses lewat **indeks**. Berbeda dengan Pascal yang biasanya memulai indeks dari 1, indeks array di C dan C++ selalu dimulai dari **0**.

Gambaran sederhana array dengan *n* elemen:

| Alamat | Indeks | Nilai |
| --- | --- | --- |
| Alamat#1 | 0 | Nilai ke-1 |
| Alamat#2 | 1 | Nilai ke-2 |
| Alamat#3 | 2 | Nilai ke-3 |
| Alamat#4 | 3 | Nilai ke-4 |
| Alamat#5 | 4 | Nilai ke-5 |
| … | … | … |
| Alamat#n | n-1 | Nilai ke-n |

Jadi array dengan 5 elemen punya indeks 0 sampai 4. Mengakses indeks di luar rentang itu (misalnya indeks 5) tidak akan dicegah oleh compiler, tapi menyebabkan perilaku tak terduga dan merupakan sumber bug klasik, termasuk celah *buffer overflow*.

Sebelum dipakai, array harus dideklarasikan dengan tanda kurung siku `[ ]`:

```cpp
tipe_data nama_array[jumlah_elemen];
```

Contoh:

```cpp
int nilai[50];
char abjad[26];
float nilai_rata[30];
```

## Contoh program: mengisi dan menampilkan array

Program berikut meminta pengguna memasukkan 6 bilangan bulat, menyimpannya ke array `data`, lalu menampilkannya kembali. Array dideklarasikan dengan `int data[6];`, dan perulangan `for` berjalan dari indeks 0 sampai 5.

```cpp
#include <iostream>
using namespace std;

// created by dalpan
int main() {
    int data[6];

    for (int i = 0; i < 6; i++) {
        cout << "Masukkan data pada elemen ke-" << i << " = ";
        cin >> data[i];
    }

    cout << "\n";
    for (int i = 0; i < 6; i++) {
        cout << "Data elemen ke-" << i << " = " << data[i] << "\n";
    }
    return 0;
}
```

Hasilnya akan seperti ini:

[![](array-327286.png)](array-327286.png)

## Array dua dimensi

Array tidak hanya bisa menyimpan data satu dimensi, tetapi juga data dua dimensi seperti tabel, misalnya:

| No | Nilai 1 | Nilai 2 |
| --- | --- | --- |
| 12345 | 90 | 80 |
| 12346 | 75 | 80 |
| 12344 | 90 | 60 |
| 12343 | 70 | 85 |

Array dua dimensi dideklarasikan dengan:

```cpp
tipe_data nama_variabel[jumlah_baris][jumlah_kolom];
```

Contoh program:

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

// created by dalpan
int main() {
    int data[3][2] = {{5, 6}, {1, 2}, {0, 0}};

    cout << "Data larik 2D\n\n";
    cout << "  A  B\n";
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 2; j++) {
            cout << setw(3) << data[i][j];
        }
        cout << "\n";
    }
    return 0;
}
```

Hasilnya akan seperti ini:

[![](array2-81514b.png)](array2-81514b.png)

Setelah mempelajari array di C++, selanjutnya kita akan membahas fungsi prosedural (fungsi tanpa nilai balik) pada C++.
