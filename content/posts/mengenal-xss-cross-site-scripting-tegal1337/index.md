---
title: Mengenal XSS (Cross-Site Scripting) | Tegal1337
date: '2019-10-01T17:25:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /mengenal-xss-cross-site-scripting-tegal1337/
author: Danang Avan Maulana
categories:
- Exploit
- Hacking
- Javascript
- XSS
tags: []
description: Pengertian XSS (Cross-Site Scripting), dampaknya, contoh lab sederhana dengan PHP, dan cara mencegahnya dengan htmlspecialchars, encoding sesuai konteks, serta CSP.
wp_id: 2683
authors:
- dalpan
---

[![](mengenal-xss-tegal1337-cdd335.png)](mengenal-xss-tegal1337-cdd335.png)

Halo, sobat bounty hunter. Kali ini saya ingin membahas salah satu jenis bug favorit saya, yaitu XSS.

## Apa itu XSS?

**XSS (Cross-Site Scripting)** adalah kerentanan yang memungkinkan penyerang menyisipkan script, biasanya JavaScript, ke dalam halaman web, sehingga script tersebut dijalankan oleh browser pengguna lain. XSS termasuk kerentanan yang paling sering ditemukan di aplikasi web, bahkan di perusahaan besar seperti Google, Yahoo, dan Facebook, laporan XSS di program bug bounty mereka sangat banyak.

Dampaknya bisa serius, antara lain:

- **Pencurian cookie** (*cookie stealing*) dan **pembajakan sesi** (*session hijacking*), jika cookie sesi tidak dilindungi dengan atribut `HttpOnly`;
- melakukan aksi atas nama korban di aplikasi tersebut;
- **pengalihan berbahaya** (*malicious redirect*) ke situs phishing;
- mengubah tampilan halaman untuk menipu korban.

Pola dasarnya: penyerang memasukkan kode JavaScript ke input yang kemudian ditampilkan kembali oleh website tanpa di-*encode*, sehingga browser menganggapnya sebagai bagian dari halaman dan menjalankannya.

Kenapa disebut XSS, bukan CSS? Karena singkatan CSS sudah lebih dulu dipakai untuk *Cascading Style Sheets* di dunia desain web.

Jenis XSS yang umum dikenal ada tiga: **reflected** (payload ikut di request dan langsung dipantulkan di respons), **stored** (payload tersimpan di database dan tampil ke pengguna lain), dan **DOM-based** (terjadi sepenuhnya di JavaScript sisi browser).

## Percobaan di lab

Buat file `form.php` berikut di komputer sendiri:

```php
<html>
<head>
<title>Mengenal XSS | Tegal1337</title>
</head>
<body>
<h1>Mengenal XSS | Tegal1337</h1>
<form action="" method="post">
<input type="text" name="q" value="" />
<input type="submit" value="Search" />
</form>
<?php
if (isset($_POST['q'])) echo 'Kamu mencari: ' . $_POST['q'];
?>
</body>
</html>
```

Jalankan dengan server bawaan PHP, lalu buka `http://localhost:8000/form.php`:

```bash
php -S localhost:8000
```

Masukkan payload sederhana berikut ke kolom pencarian:

```html
<script>alert(document.domain)</script>
```

Akan muncul pop-up seperti ini:

[![](xss-0edf1e.png)](xss-0edf1e.png)

Script yang kita masukkan tereksekusi, artinya halaman tersebut rentan XSS (jenis *reflected*).

## Cara mencegahnya

**1. Encode output sesuai konteks.** Di PHP, gunakan `htmlspecialchars()` setiap kali menampilkan data dari pengguna ke dalam HTML. Fungsi ini mengubah karakter khusus menjadi *HTML entity*: `<` menjadi `&lt;`, `>` menjadi `&gt;`, `&` menjadi `&amp;`, `"` menjadi `&quot;`, dan dengan flag `ENT_QUOTES`, `'` menjadi `&#039;`.

```php
<?php
if (isset($_POST['q'])) {
    echo 'Kamu mencari: ' . htmlspecialchars($_POST['q'], ENT_QUOTES, 'UTF-8');
}
?>
```

`htmlentities()` bekerja serupa, tetapi mengubah **semua** karakter yang punya padanan entity (misalnya huruf beraksen), bukan hanya karakter khusus HTML. Untuk mencegah XSS, `htmlspecialchars()` sudah cukup.

```php
<?php
$str = "A 'quote' is <b>bold</b>";
echo htmlspecialchars($str, ENT_QUOTES, 'UTF-8');
// Output: A &#039;quote&#039; is &lt;b&gt;bold&lt;/b&gt;
?>
```

**2. Perhatikan konteks.** `htmlspecialchars()` aman untuk isi elemen HTML dan nilai atribut yang diberi tanda kutip. Tapi tidak cukup untuk konteks lain, misalnya di dalam tag `<script>`, di atribut event seperti `onclick`, atau di URL `href="javascript:..."`. Untuk konteks tersebut, perlu encoding atau validasi yang berbeda. Template engine modern (seperti Twig atau Blade) melakukan *auto-escaping* sehingga lebih aman.

**3. Jangan andalkan `strip_tags()`.** Fungsi ini menghapus tag HTML, dan bisa diberi pengecualian untuk tag tertentu seperti `<b>` atau `<p>`. Namun tag yang diizinkan tetap bisa disisipi atribut berbahaya, misalnya `<p onmouseover=...>`. Kalau memang perlu mengizinkan sebagian HTML, gunakan *sanitizer* khusus seperti HTML Purifier.

```php
<?php
$text = '<p>Test paragraph.</p><!-- Comment --> Other text';
echo strip_tags($text);         // Test paragraph. Other text
echo "\n";
echo strip_tags($text, '<p>');  // <p>Test paragraph.</p> Other text
?>
```

**4. Tambahkan lapisan pertahanan.** Pasang *Content Security Policy* (CSP) untuk membatasi script yang boleh dijalankan, dan atribut `HttpOnly` pada cookie sesi agar tidak bisa dibaca JavaScript.

Dengan langkah-langkah di atas, risiko XSS bisa ditekan jauh, meskipun selalu ada kemungkinan bypass kalau encoding tidak sesuai konteks.
