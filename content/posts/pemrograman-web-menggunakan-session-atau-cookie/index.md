---
title: 'Pemrograman Web: Menggunakan Session atau Cookie?'
date: '2020-05-03T13:34:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /pemrograman-web-menggunakan-session-atau-cookie/
author: Danang Avan Maulana
categories:
- PHP
- Security Tips
tags: []
description: Perbedaan session dan cookie di pemrograman web, mulai dari tempat penyimpanan, kapasitas, keamanan, sampai contoh sistem login dan daftar dengan session di PHP yang aman.
wp_id: 2652
authors:
- dalpan
---

**Session** dan **cookie** sama-sama dipakai untuk menyimpan data agar bisa dipakai kembali di halaman-halaman web lain. Keduanya juga saling terkait: session di PHP biasanya bekerja dengan menyimpan **ID session** di sebuah cookie, sedangkan datanya disimpan di server.

Dalam praktik, session biasa dipakai untuk menyimpan status login dan membatasi akses ke halaman tertentu. Cookie biasa dipakai untuk menyimpan data kecil di browser, misalnya preferensi tampilan atau fitur "ingat saya", dengan masa berlaku tertentu.

Perbedaan lainnya:

**Definisi**

- **Session:** penyimpanan data sementara di sisi server yang terhubung dengan satu pengguna selama ia berinteraksi dengan website.
- **Cookie:** potongan kecil data yang dikirim website dan disimpan oleh browser pengguna, lalu dikirim kembali ke server pada setiap request ke website tersebut.

**Tempat penyimpanan**

- **Session:** disimpan di server. Browser hanya menyimpan ID session-nya.
- **Cookie:** disimpan di browser pengguna.

**Kapasitas data**

- **Session:** bisa menyimpan data dalam jumlah relatif besar, tergantung kapasitas server.
- **Cookie:** kecil, sekitar 4 KB per cookie.

**Keamanan**

- **Session:** isi data tidak bisa dibaca atau diubah langsung oleh pengguna. Namun ID session tetap harus dijaga, karena siapa pun yang memegangnya bisa mengambil alih sesi (*session hijacking*).
- **Cookie:** isinya bisa dilihat dan diubah oleh pengguna, jadi jangan menyimpan data sensitif atau data yang dipercaya mentah-mentah (misalnya `role=admin`) di cookie.

**Masa berlaku**

- **Session:** umumnya berakhir ketika browser ditutup atau setelah tidak aktif dalam waktu tertentu, atau ketika dihapus oleh server (misalnya saat logout).
- **Cookie:** bertahan sampai waktu kedaluwarsanya habis atau dihapus pengguna. Cookie tanpa waktu kedaluwarsa hilang saat browser ditutup.

## Contoh: login dan daftar memakai session

Pertama, buat database (misalnya `latihan`) dengan tabel `user` berisi tiga kolom: `id`, `username`, dan `password`.

[![](session-dan-cookie-40fa0e.png)](session-dan-cookie-40fa0e.png)

Kolom `password` sebaiknya bertipe `VARCHAR(255)`, karena kita akan menyimpan *hash* password, bukan password asli.

Buat file `koneksi.php` untuk menghubungkan ke database:

```php
<?php
$hostname = "localhost";
$username = "root";
$password = "";
$dbname   = "latihan";
$db = new mysqli($hostname, $username, $password, $dbname);
```

Halaman `index.php` hanya boleh diakses setelah login. Cek session-nya di bagian atas file:

```php
<?php
session_start();
if (!isset($_SESSION['username'])) {
    header('Location: login.php');
    exit;
}
$username = $_SESSION['username'];
```

Jika session `username` tidak ada, fungsi `header()` mengalihkan pengguna ke `login.php`, dan `exit` memastikan sisa halaman tidak ikut dikirim. Jika ada, halaman `index.php` boleh diakses.

Buat form pendaftaran `daftar.php` (form HTML biasa dengan input `username` dan `password`, method POST ke `proses-daftar.php`), lalu buat `proses-daftar.php`:

```php
<?php
require_once "koneksi.php";
$username = trim($_POST['username'] ?? '');
$pass     = $_POST['password'] ?? '';

if ($username === '' || $pass === '') {
    exit("Masih ada data yang kosong! <a href='daftar.php'>Kembali</a>");
}

$cek = $db->prepare("SELECT id FROM user WHERE username = ?");
$cek->bind_param("s", $username);
$cek->execute();
if ($cek->get_result()->num_rows > 0) {
    exit("Username sudah terdaftar! <a href='daftar.php'>Kembali</a>");
}

$hash = password_hash($pass, PASSWORD_DEFAULT);
$simpan = $db->prepare("INSERT INTO user (username, password) VALUES (?, ?)");
$simpan->bind_param("ss", $username, $hash);

if ($simpan->execute()) {
    echo "Pendaftaran sukses, silakan <a href='login.php'>login</a>";
} else {
    echo "Proses gagal!";
}
```

Selanjutnya buat form `login.php` (input `username` dan `password`, method POST ke `proses-login.php`), lalu `proses-login.php`:

```php
<?php
session_start();
require_once "koneksi.php";
$username = $_POST['username'] ?? '';
$pass     = $_POST['password'] ?? '';

$stmt = $db->prepare("SELECT username, password FROM user WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$hasil = $stmt->get_result()->fetch_assoc();

if ($hasil && password_verify($pass, $hasil['password'])) {
    session_regenerate_id(true);  // cegah session fixation
    $_SESSION['username'] = $hasil['username'];
    header('Location: index.php');
    exit;
}
echo "Username atau password salah! <a href='login.php'>Kembali</a>";
```

Beberapa hal penting di kode di atas:

- **Prepared statement** (`prepare` dan `bind_param`) mencegah SQL injection. Versi lama tutorial ini menyisipkan input langsung ke query, sehingga rentan.
- **`password_hash()` dan `password_verify()`** menyimpan password dalam bentuk hash, bukan teks asli.
- **Pesan error yang sama** untuk username tidak ditemukan dan password salah, supaya penyerang tidak bisa menebak username mana yang terdaftar.
- **`session_regenerate_id(true)`** membuat ID session baru setelah login berhasil.

Terakhir, buat `logout.php` untuk mengakhiri session:

```php
<?php
session_start();
$_SESSION = [];
session_destroy();
header('Location: login.php');
exit;
```

Untuk menyimpan status login, saya sendiri lebih memilih session, karena datanya disimpan di server dan tidak bisa diubah pengguna. Cookie tetap berguna untuk data kecil yang tidak sensitif, dan cookie ID session sebaiknya diberi atribut `HttpOnly`, `Secure`, dan `SameSite`.
