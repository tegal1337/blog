---
title: Insecure Data Storage Vulnerabilities – Android
date: '2024-05-25T09:33:49+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /insecure-data-storage-vulnerabilities-android/
author: Danang Avan Maulana
categories:
- Android
- Infosec
- Mobile Pentest
tags:
- Android Pentest
- Databreach
- Infosec
- Mobile Pentest
- Sensitive Data Exposure
description: 'Mengenal insecure data storage di Android, yaitu shared preferences, internal dan external storage, serta SQLite, lewat praktik di aplikasi DIVA dan cara menyimpan data sensitif dengan aman.'
wp_id: 4743
cover:
  image: Blue-and-Pink-Grainy-Gradient-Dreamy-Futuristic-Modern-Mobile-App-Presentation.png
  alt: Insecure Data Storage Vulnerabilities – Android
  relative: true
authors:
- dalpan
---

*Insecure data storage* (penyimpanan data yang tidak aman) adalah salah satu masalah keamanan yang paling sering ditemukan di aplikasi Android. Masalah ini terjadi ketika data sensitif, seperti data pribadi pengguna, password, atau token autentikasi, disimpan di perangkat tanpa perlindungan. Berikut beberapa tempat penyimpanan yang umum dipakai di Android beserta risikonya:

#### 1. **Shared Preferences**

- **Deskripsi:** menyimpan data dalam pasangan kunci-nilai (*key-value*).
- **Risiko:** data disimpan sebagai teks biasa (*plaintext*) di file XML di direktori privat aplikasi (`/data/data/<package>/shared_prefs/`). Data ini bisa dibaca jika perangkat di-root, lewat backup (`android:allowBackup="true"`), atau lewat kerentanan lain.
- **Contoh kode yang tidak aman:**

```
SharedPreferences prefs = getSharedPreferences("MyPrefs", MODE_PRIVATE);
SharedPreferences.Editor editor = prefs.edit();
editor.putString("username", "user123");
editor.putString("password", "mypassword");
editor.apply();
```

#### 2. **Internal Storage**

- **Deskripsi:** menyimpan file di direktori privat yang hanya bisa diakses aplikasi itu sendiri.
- **Risiko:** lebih aman daripada penyimpanan eksternal, tapi isinya tidak dienkripsi oleh aplikasi dan tetap bisa dibaca jika perangkat di-root atau lewat backup.
- **Contoh kode yang tidak aman:**

```
String filename = "myfile.txt";
String content = "Sensitive data here";
FileOutputStream outputStream;
try {
outputStream = openFileOutput(filename, Context.MODE_PRIVATE);
outputStream.write(content.getBytes());
outputStream.close();
} catch (Exception e) {
e.printStackTrace();
}
```

#### 3. **External Storage**

- **Deskripsi:** penyimpanan bersama, seperti `/sdcard` atau kartu SD, yang bisa diakses pengguna dan aplikasi lain.
- **Risiko:** file di sini bisa dibaca aplikasi lain yang punya izin penyimpanan dan bisa disalin lewat USB. Sejak Android 10 aksesnya dibatasi *scoped storage*, tapi penyimpanan eksternal tetap bukan tempat untuk data sensitif.
- **Contoh kode yang tidak aman:**

```
String filename = "myfile.txt";
String content = "Sensitive data here";
File file = new File(Environment.getExternalStorageDirectory(), filename);
try {
FileOutputStream outputStream = new FileOutputStream(file);
outputStream.write(content.getBytes());
outputStream.close();
} catch (Exception e) {
e.printStackTrace();
}
```

#### 4. **SQLite Database**

- **Deskripsi:** database lokal untuk menyimpan data aplikasi dalam bentuk tabel.
- **Risiko:** isi database tersimpan *plaintext* di direktori privat aplikasi (`/data/data/<package>/databases/`). Jika perangkat di-root atau file database bocor, data sensitif langsung terbaca.
- **Contoh kode yang tidak aman:**

```
SQLiteDatabase db = this.openOrCreateDatabase("MyDatabase", MODE_PRIVATE, null);
db.execSQL("CREATE TABLE IF NOT EXISTS Users (username VARCHAR, password VARCHAR);");
db.execSQL("INSERT INTO Users (username, password) VALUES ('tegalsec', 'mypassword');");
```

### Exploiting insecure data storage

Untuk praktik, saya memakai aplikasi [DIVA (Damn Insecure and Vulnerable App)](https://github.com/payatu/diva-android). Langkah membaca data di bawah membutuhkan perangkat yang sudah di-root atau emulator.

### Practical #1

#### Step 1 : Decompile the App

Untuk melihat cara aplikasi menyimpan data, dekompilasi aplikasinya dengan jadx.

- [Download JADX](https://github.com/skylot/jadx)

![](Screenshot_63.png)

Dari kode di atas terlihat DIVA memakai `PreferenceManager` untuk menyimpan kredensial dalam bentuk *plaintext*. `PreferenceManager` menyimpan data sebagai file XML di direktori aplikasi.

#### Step 2 : Input Credential

Masukkan data acak ke aplikasi untuk melihat bagaimana data itu disimpan.

![](Screenshot_64.png)

#### Step 3: Access Stored Data

Siapa pun yang memiliki akses root bisa membaca data tersebut. Lewat `adb shell` dengan akses root, buka file:

`/data/data/jakhar.aseem.diva/shared_prefs/jakhar.aseem.diva_preferences.xml`

### Remediasi

Jangan simpan password di perangkat. Jika harus menyimpan data sensitif seperti token, enkripsi dulu dengan kunci yang disimpan di **Android Keystore**, misalnya menggunakan library Tink. `EncryptedSharedPreferences` dulu menjadi pilihan umum, tapi library Jetpack Security-nya kini sudah *deprecated*.

### Practical #2

#### Step 1 : Decompile the App

Dekompilasi aplikasi dengan jadx. Kali ini kredensial disimpan ke database SQLite.

![](Screenshot_66.png)

#### Step 2: Input Credential

Masukkan kredensial ke dalam aplikasi.

![](Screenshot_67.png)

#### Step 3: Read file in Database

Buka direktori database aplikasi:

`/data/data/jakhar.aseem.diva/databases`

Buka file database-nya dengan `sqlite3`. Terlihat kredensial disimpan dalam *plaintext*.

### Remediasi

Gunakan SQLCipher untuk mengenkripsi seluruh database SQLite, atau enkripsi kolom sensitif dengan algoritma yang aman (misalnya AES-GCM) dan kunci dari Android Keystore sebelum disimpan.

### Practical #3

#### Step 1 : Decompile the App

Dekompilasi lagi dengan jadx. Kali ini kredensial ditulis ke sebuah file sementara.

![](Screenshot_70.png)

#### Step 2: Input Credential

Masukkan data acak untuk melihat bagaimana aplikasi menyimpannya.

![](Screenshot_69.png)

#### Step 3: Read File

Buka file yang dibuat aplikasi. Isinya kredensial dalam *plaintext*.

![](Screenshot_68.png)

### Remediasi

Jangan menulis data sensitif ke file sementara. Jika data memang harus disimpan, enkripsi dengan kunci dari Android Keystore. Jika tujuannya hanya memverifikasi password, simpan hash-nya dengan algoritma khusus password seperti Argon2, bcrypt, atau PBKDF2 dengan *salt*. Jangan pakai MD5 atau SHA-1, karena keduanya terlalu cepat dan mudah di-*crack*.
