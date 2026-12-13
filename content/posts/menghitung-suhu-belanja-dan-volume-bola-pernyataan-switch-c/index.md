---
title: Menghitung Suhu, Belanja, dan Volume Bola | Pernyataan Switch | C++
date: '2018-12-14T08:20:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /menghitung-suhu-belanja-dan-volume-bola-pernyataan-switch-c/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Contoh program C++ dengan pernyataan switch untuk konversi suhu, menghitung total belanja dengan diskon, serta luas permukaan dan volume bola.
wp_id: 2688
authors:
- dalpan
---

[![](PERNYATAAN-SWITCH-C-2B-2B-43b55e.png)](PERNYATAAN-SWITCH-C-2B-2B-43b55e.png)

Pernyataan `switch` adalah pernyataan seleksi untuk mengatur jalannya program berdasarkan nilai sebuah ekspresi. Dengan `switch`, program bisa berjalan fleksibel sesuai pilihan pengguna: nilai ekspresi dicocokkan dengan setiap `case`, lalu blok `case` yang cocok dijalankan sampai bertemu `break`.

Berikut contoh program untuk menghitung konversi suhu, total belanja, serta luas permukaan dan volume bola dengan pernyataan `switch`.

```cpp
#include <iostream>
using namespace std;

const double PI = 3.14159;

int main() {
    int pilih;
    cout << "---------------------------------------\n";
    cout << "Coded by Danang Avan Maulana\n";
    cout << "---------------------------------------\n\n";
    cout << "Pilih program yang akan dijalankan\n\n";
    cout << "1. Konversi suhu\n";
    cout << "2. Menghitung total belanja\n";
    cout << "3. Menghitung luas permukaan dan volume bola\n\n";
    cout << "Tulis (1-3): ";
    cin >> pilih;

    switch (pilih) {
    case 1: {
        double cel;
        cout << "Masukkan suhu dalam Celsius: ";
        cin >> cel;

        double far = cel * 1.8 + 32;
        double rea = cel * 0.8;

        cout << "Suhu dalam Fahrenheit: " << far << endl;
        cout << "Suhu dalam Reamur: " << rea << endl;
        break;
    }
    case 2: {
        const char *barang[] = {"Telur", "Beras", "Minyak", "Kopi", "Tempe", "Bayam", "Susu", "Teh"};
        long total = 0;

        cout << "Menghitung total belanja\n\n";
        for (int i = 0; i < 8; i++) {
            long harga;
            cout << barang[i] << ", harganya: ";
            cin >> harga;
            total += harga;
        }

        long diskon = total * 15 / 100;   // diskon 15%
        long bayar  = total - diskon;

        cout << "Total belanja: " << total << endl;
        cout << "Promo diskon 15%\n";
        cout << "Total setelah diskon: " << bayar << endl;

        char member;
        cout << "Apakah Anda member? (y/n): ";
        cin >> member;

        if (member == 'y' || member == 'Y') {
            long bayarMember = bayar - 20000;
            if (bayarMember < 0) bayarMember = 0;
            cout << "Anda mendapat potongan lagi sebesar 20000\n";
            cout << "Jadi Anda membayar: " << bayarMember << endl;
        } else {
            cout << "Anda bukan member, jadi Anda membayar: " << bayar << endl;
        }
        break;
    }
    case 3: {
        double jari;
        cout << "Menghitung luas permukaan dan volume bola\n\n";
        cout << "Masukkan jari-jari: ";
        cin >> jari;

        double luas = 4 * PI * jari * jari;
        double vol  = 4.0 / 3.0 * PI * jari * jari * jari;

        cout << "Luas permukaan bola: " << luas << endl;
        cout << "Volume bola: " << vol << endl;
        break;
    }
    default:
        cout << "Pilihan tidak tersedia.\n";
    }
    return 0;
}
```

Beberapa hal yang perlu diperhatikan dari program di atas:

- Setiap `case` dibungkus kurung kurawal `{ }` supaya variabel yang dideklarasikan di dalamnya punya *scope* sendiri. Tanpa kurung kurawal, compiler bisa menolak program ketika ada variabel yang diinisialisasi di dalam `case`.
- Rumus Fahrenheit ditulis `cel * 1.8 + 32`. Hati-hati dengan `cel *= 1.8 + 32`, karena itu sama dengan `cel = cel * 33.8` dan sekaligus mengubah nilai `cel`.
- Input member dicek dengan `member == 'y'`. Kalau hanya ditulis `if (member)`, kondisinya selalu benar untuk karakter apa pun.
- Luas dan volume bola memakai tipe `double`, karena hasilnya berupa bilangan pecahan.
- `default` menangani input di luar 1 sampai 3.
- Header `conio.h` dihapus karena bukan bagian dari standar C++ dan tidak tersedia di semua compiler.
