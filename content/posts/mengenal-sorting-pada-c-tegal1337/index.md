---
title: Mengenal Sorting pada C++ | Tegal1337
date: '2019-12-02T15:46:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-sorting-pada-c-tegal1337/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Belajar sorting (pengurutan data) di C++ dengan bubble sort, selection sort, dan quick sort, lengkap dengan contoh program yang bisa langsung dikompilasi.
wp_id: 2667
authors:
- dalpan
---

[![](MENGENAL-SORTING-PADA-C-2B-2B--7C-TEGAL1337-7fb0f6.png)](MENGENAL-SORTING-PADA-C-2B-2B--7C-TEGAL1337-7fb0f6.png)

Sebelumnya kita sudah belajar tentang [pointer pada C++](/mengenal-pointer-pada-c-tegal1337/). Sekarang kita lanjut ke **sorting**.

**Sorting** adalah proses mengurutkan data yang sebelumnya acak menjadi teratur menurut aturan tertentu. Ada dua jenis urutan:

- **Ascending**: dari nilai kecil ke besar.
- **Descending**: dari nilai besar ke kecil.

Ada banyak algoritma untuk mengurutkan data. Pada array, pengurutan dilakukan dengan menukar posisi elemen (*swap*).

## Bubble sort

Bubble sort membandingkan setiap elemen dengan elemen di sebelahnya. Jika elemen sekarang lebih besar dari elemen berikutnya, posisinya ditukar. Proses ini diulang sampai tidak ada lagi yang perlu ditukar, sehingga nilai terbesar "menggelembung" ke akhir array.

```cpp
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int numList[8] = {5, 34, 32, 25, 75, 42, 22, 2};

    cout << "Data sebelum diurutkan:\n";
    for (int i = 0; i < 8; i++) cout << setw(3) << numList[i];
    cout << "\n\n";

    for (int i = 0; i < 7; i++) {
        for (int j = 0; j < 7 - i; j++) {
            if (numList[j] > numList[j + 1]) {
                int swap = numList[j];
                numList[j] = numList[j + 1];
                numList[j + 1] = swap;
            }
        }
    }

    cout << "Data setelah diurutkan:\n";
    for (int i = 0; i < 8; i++) cout << setw(3) << numList[i];
    cout << endl;
    return 0;
}
```

Output:

```text
Data sebelum diurutkan:
  5 34 32 25 75 42 22  2

Data setelah diurutkan:
  2  5 22 25 32 34 42 75
```

Batas loop dalam ditulis `7 - i`, karena setelah putaran ke-*i*, sebanyak *i* elemen terbesar sudah berada di posisi akhirnya dan tidak perlu dibandingkan lagi.

## Selection sort

Selection sort mencari elemen **terkecil** dari bagian array yang belum terurut, lalu menukarnya dengan elemen pertama di bagian tersebut. Proses diulang untuk posisi berikutnya sampai seluruh array terurut.

```cpp
void selectionSort(int array[], int size) {
    for (int i = 0; i < size - 1; i++) {
        int smallest = i;
        for (int j = i + 1; j < size; j++) {
            if (array[j] < array[smallest]) {
                smallest = j;
            }
        }
        // tukar setelah elemen terkecil ditemukan, di dalam loop luar
        int temp = array[i];
        array[i] = array[smallest];
        array[smallest] = temp;
    }
}
```

## Quick sort

Quick sort memilih satu elemen sebagai **pivot**, lalu menyusun array sehingga elemen yang lebih kecil dari pivot berada di sebelah kiri dan elemen yang lebih besar berada di sebelah kanan. Hasilnya dua sub-array, kiri dan kanan pivot. Kedua sub-array itu kemudian diurutkan lagi dengan cara yang sama (rekursif) sampai setiap bagian hanya berisi satu elemen.

```cpp
int partition(int a[], int low, int high) {
    int pivot = a[high];  // elemen terakhir sebagai pivot
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (a[j] < pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[high]; a[high] = t;
    return i + 1;  // posisi akhir pivot
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int p = partition(a, low, high);
        quickSort(a, low, p - 1);
        quickSort(a, p + 1, high);
    }
}
```

Cara memanggilnya: `quickSort(data, 0, n - 1);` dengan `n` adalah jumlah elemen.

Di program sungguhan, biasanya kita cukup memakai `std::sort` dari header `<algorithm>`, misalnya `std::sort(data, data + n);`, yang sudah teroptimasi dengan baik.

Setelah mengenal sorting di C++, selanjutnya kita akan belajar searching dan cara penulisannya di C++.
