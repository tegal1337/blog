---
title: Mengenal Perulangan (Looping) pada C++ | Tegal1337
date: '2020-05-01T15:01:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-perulangan-looping-pada-c-tegal1337/
author: Danang Avan Maulana
categories:
- C++
- Cpp
tags: []
description: Belajar perulangan di C++ dengan for, while, dan do-while, termasuk bagian-bagian sintaksnya, perbedaan while dan do-while, serta contoh program.
wp_id: 2658
authors:
- dalpan
---

Sebelumnya kita sudah belajar tentang [percabangan (selection) dengan IF, nested IF, dan switch di C++](/mengenal-percabangan-selection-dengan-if-nested-if-dan-switch-c/). Sekarang kita lanjut ke **perulangan (looping)**.

[![](mengenal-looping-tegal1337-d68127.png)](mengenal-looping-tegal1337-d68127.png)

Dengan [percabangan](/mengenal-percabangan-selection-dengan-if-nested-if-dan-switch-c/), program bisa memilih jalur berdasarkan kondisi. Tapi sering kali kita juga perlu menjalankan sekumpulan perintah berulang kali, misalnya terus meminta input sampai pengguna memasukkan nilai yang valid. Di sinilah kita memakai **perulangan** atau *looping*.

Looping juga membuat program lebih ringkas. Misalnya kita ingin menampilkan nomor urut 1 sampai 100. Tanpa looping, kita harus menulis 100 baris perintah. Dengan looping, cukup beberapa baris.

## 1. Perulangan for

Bentuk umum:

```cpp
for (inisialisasi; kondisi; increment) {
    statement;
}
```

- **Inisialisasi** dijalankan sekali di awal, biasanya untuk membuat dan memberi nilai awal variabel pengontrol perulangan. Contoh: `int i = 1`.
- **Kondisi** diperiksa sebelum setiap putaran. Selama bernilai benar, perulangan terus berjalan. Contoh: `i <= 10` berarti perulangan berjalan selama `i` kurang dari atau sama dengan 10.
- **Increment** dijalankan setelah setiap putaran untuk mengubah variabel pengontrol, umumnya bertambah satu (`i++`) atau berkurang satu (`i--`).
- **Statement** adalah kode yang diulang. Kurung kurawal `{ }` menandai blok yang diulang.

Contoh menampilkan angka 1 sampai 10:

```cpp
for (int i = 1; i <= 10; i++) {
    cout << i << " ";
}
```

## 2. Perulangan while

Pada `while`, program terus mengulang statement selama kondisinya bernilai benar.

```cpp
while (kondisi) {
    statement;
}
```

Kondisi diperiksa **di awal** setiap putaran. Perulangan berhenti ketika kondisi bernilai salah. `while` cocok dipakai ketika jumlah perulangan tidak diketahui sebelumnya. Pastikan ada statement di dalam perulangan yang pada akhirnya membuat kondisi bernilai salah, supaya tidak terjadi perulangan tanpa akhir (*infinite loop*).

Kurung kurawal wajib jika statement lebih dari satu baris. Jika hanya satu statement, kurung kurawal boleh dihilangkan, meski tetap dianjurkan untuk dipakai.

## 3. Perulangan do-while

`do-while` hampir sama dengan `while`:

```cpp
do {
    statement;
} while (kondisi);
```

Perbedaannya terletak pada **letak pengecekan kondisi**:

- Pada `while`, kondisi dicek **di awal**. Jika sejak awal kondisinya salah, statement tidak pernah dijalankan.
- Pada `do-while`, kondisi dicek **di akhir**. Jadi meskipun kondisinya salah, statement tetap dijalankan **minimal satu kali**.

## Contoh program

**Perulangan dengan while:**

1. Tampilkan teks judul dengan `cout`.
2. Deklarasikan variabel `a` bertipe `int` dengan nilai awal 125.
3. Gunakan `while` dengan kondisi `a <= 200`. Di dalamnya, tampilkan isi `a` diikuti `", "`, lalu tambahkan `a` dengan 5 (`a += 5`).

Perulangan berjalan selama `a <= 200` bernilai benar, dan berhenti ketika kondisi itu salah.

**Perulangan dengan do-while:**

1. Tampilkan teks judul dengan `cout`.
2. Deklarasikan variabel `b` bertipe `int` dengan nilai awal 125.
3. Gunakan `do-while`. Statement di dalam `do { }` dijalankan dulu minimal sekali, yaitu menampilkan isi `b` lalu menambahkannya dengan 5 (`b += 5`). Setelah itu kondisi `b <= 200` diperiksa. Selama kondisinya benar, statement diulang.

Source code:

```cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Perulangan dengan while\n";
    int a = 125;
    while (a <= 200) {
        cout << a << ", ";
        a += 5;
    }
    cout << endl << endl;

    cout << "Perulangan dengan do-while\n";
    int b = 125;
    do {
        cout << b << ", ";
        b += 5;
    } while (b <= 200);
    cout << endl;

    return 0;
}
```

Hasil:

[![](perulangan-0b774a.png)](perulangan-0b774a.png)

Kedua perulangan menghasilkan output yang sama, karena kondisi awalnya (`125 <= 200`) sudah benar. Coba ganti nilai awal menjadi 300: perulangan `while` tidak menampilkan apa pun, sedangkan `do-while` tetap menampilkan `300,` satu kali.
