---
title: Mengenal Pointer pada C++ | Tegal1337
date: '2019-12-01T14:07:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-pointer-pada-c-tegal1337/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Belajar pointer di C++, mulai dari deklarasi, operator & dan *, pointer void, sampai alokasi memori dinamis dengan new dan delete, lengkap dengan contoh program.
wp_id: 2668
authors:
- dalpan
---

[![](MENGENAL-POINTER-PADA-C-2B-2B--7C-TEGAL1337-0c0e3b.png)](MENGENAL-POINTER-PADA-C-2B-2B--7C-TEGAL1337-0c0e3b.png)

Sebelumnya kita sudah belajar tentang [array pada C++](/mengenal-array-di-c-tegal1337/). Sekarang kita lanjut ke **pointer**.

## Apa itu pointer?

Salah satu kelebihan bahasa C dan [C++](/fungsi-dan-struktur-dasar-pemrograman-bahasa-c-tegal1337/) adalah dukungan penuh untuk memanipulasi memori secara langsung lewat **pointer**. Di balik kelebihannya, pointer juga salah satu fitur yang paling berbahaya. Penggunaan pointer yang salah bisa membuat program *crash*, menimbulkan bug yang sangat sulit dilacak, bahkan menjadi celah keamanan seperti *buffer overflow* dan *use-after-free*.

## Variabel pointer

Pointer adalah variabel yang menyimpan **alamat memori**. Bentuk umum deklarasinya:

```cpp
tipe_data *nama_pointer;  // atau
tipe_data * nama_pointer; // atau
tipe_data* nama_pointer;
```

Tipe data di depan menyatakan jenis data yang berada di alamat yang ditunjuk pointer. Contoh pointer `P` yang menunjuk ke data bertipe `long`:

```cpp
long *P;
```

Jika ada variabel bertipe `long` bernama `X`, kita bisa membuat `P` menunjuk ke alamat `X`:

```cpp
long X;   // deklarasi variabel X bertipe long
long *P;  // deklarasi pointer P yang menunjuk ke tipe long
P = &X;   // P sekarang menyimpan alamat X
```

Konsepnya sederhana: `P` adalah pointer (berisi alamat), dan `&X` menghasilkan alamat dari `X`. Jadi alamat `X` bisa disimpan di `P`. Untuk membaca atau mengubah nilai di alamat tersebut, gunakan operator `*` (*dereference*): `*P`.

## Tipe pointer harus cocok

Yang disimpan pointer adalah **alamat**, bukan nilai data. Tipe pointer harus sesuai dengan tipe variabel yang alamatnya disimpan. Contoh yang salah:

```cpp
double *P;
int X;
P = &X;  // error: P hanya boleh menyimpan alamat variabel bertipe double
```

## Kata kunci `new` dan `delete`

`new` dipakai untuk mengalokasikan memori secara dinamis saat program berjalan. Kata kunci ini diikuti tipe data yang akan dialokasikan, sehingga compiler tahu berapa besar memori yang dibutuhkan.

```cpp
nama_pointer = new tipe_data;        // satu elemen
nama_pointer = new tipe_data[jumlah]; // array
```

Memori yang sudah tidak dipakai harus dikembalikan dengan `delete`, supaya tidak terjadi kebocoran memori (*memory leak*):

```cpp
delete nama_pointer;    // untuk hasil new tipe_data
delete[] nama_pointer;  // untuk hasil new tipe_data[jumlah]
```

Di C++ modern, alokasi manual seperti ini sebaiknya digantikan dengan `std::vector` atau *smart pointer* (`std::unique_ptr`, `std::shared_ptr`) yang membebaskan memori secara otomatis.

## Contoh program

**Menampilkan nilai dan alamat:**

```cpp
#include <iostream>
using namespace std;

int main() {
    long *P;
    long X;
    P = &X;

    X = 10;
    cout << "Nilai X  : " << X << endl;
    cout << "Nilai *P : " << *P << endl;
    cout << "Nilai &X : " << &X << endl;

    *P = 200;  // mengubah X lewat pointer
    cout << "Nilai X  : " << X << endl;
    cout << "Nilai *P : " << *P << endl;
    cout << "Nilai &X : " << &X << endl;
    return 0;
}
```

**Pointer tanpa tipe (`void*`)**, yang bisa menyimpan alamat variabel bertipe apa pun. Pointer `void*` tidak bisa langsung di-*dereference*; harus di-*cast* dulu ke tipe yang sesuai.

```cpp
#include <iostream>
using namespace std;

int main() {
    void *P;
    int X;
    long Y;
    double Z;

    P = &X;
    X = 10;
    cout << "Nilai X  : " << X << endl;
    cout << "Nilai P  : " << P << endl;
    cout << "Nilai &X : " << &X << endl;

    P = &Y;
    Y = 2000;
    cout << "Nilai Y  : " << Y << endl;
    cout << "Nilai P  : " << P << endl;
    cout << "Nilai &Y : " << &Y << endl;

    P = &Z;
    Z = 21.0378;
    cout << "Nilai Z  : " << Z << endl;
    cout << "Nilai P  : " << P << endl;
    cout << "Nilai &Z : " << &Z << endl;
    cout << "Nilai Z lewat P : " << *static_cast<double*>(P) << endl;
    return 0;
}
```

**Menggunakan `new` untuk satu nilai dan untuk array:**

```cpp
#include <iostream>
using namespace std;

const int MAX = 5;

int main() {
    float *P1 = new float;
    *P1 = 3.14;
    cout << "Nilai *P1 : " << *P1 << endl;
    cout << "Nilai P1  : " << P1 << endl;

    int *P2 = new int[MAX];
    for (int c = 0; c < MAX; c++) {
        P2[c] = (c + 1) * 10;  // sama dengan *(P2 + c)
    }
    for (int c = 0; c < MAX; c++) {
        cout << "Nilai *P2 ke-" << c << " : " << *(P2 + c) << endl;
        cout << "Alamat P2 ke-" << c << " : " << (P2 + c) << endl;
    }

    delete P1;
    delete[] P2;
    return 0;
}
```

Perhatikan bahwa pointer `P2` sendiri tidak digeser. Kita memakai `P2 + c` untuk mengakses elemen, sehingga alamat awalnya tetap tersimpan dan bisa dibebaskan dengan `delete[]`.

**Menggunakan `delete`:**

```cpp
#include <iostream>
using namespace std;

int main() {
    int *P = new int;
    *P = 100;
    cout << "Nilai *P : " << *P << endl;

    delete P;
    P = nullptr;  // hindari dangling pointer
    return 0;
}
```

Setelah `delete`, pointer masih menyimpan alamat lama yang sudah tidak valid (*dangling pointer*). Mengisinya dengan `nullptr` mencegah pointer itu dipakai lagi tanpa sengaja.

Setelah mengenal pointer, selanjutnya kita akan belajar [sorting dan cara penulisannya di C++](/mengenal-sorting-pada-c-tegal1337/).
