---
title: Insert Google AdSense Code in PHP Script
date: '2018-07-17T09:54:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /insert-google-adsense-code-in-php-script/
author: Danang Avan Maulana
categories:
- Adsense
- Blogger
tags: []
description: Cara menyimpan kode iklan Google AdSense di variabel PHP lalu menampilkannya di halaman, dengan contoh kode dan catatan agar tidak melanggar kebijakan AdSense.
wp_id: 2698
authors:
- dalpan
---

**AdSense** adalah program periklanan dari Google. Pemilik situs web atau blog yang sudah mendaftar dan disetujui boleh memasang unit iklan di halaman mereka, dengan bentuk dan materi iklan yang ditentukan Google. Pemilik situs mendapat bagi hasil dari pendapatan iklan tersebut, antara lain dari klik pengunjung (*pay per click*) dan tayangan iklan.

[![](adsense-php-code-681839.jpg)](adsense-php-code-681839.jpg)

Di artikel ini saya menjelaskan cara memasang kode AdSense di website yang dibangun dengan **PHP**, yaitu dengan menyimpan kode AdSense ke dalam **variabel PHP**, lalu menampilkannya di bagian halaman yang diinginkan. Cara ini berguna supaya kode iklan cukup ditulis sekali dan dipakai di banyak halaman.

Contoh kode unit iklan AdSense (nilai `ca-pub-...` dan `data-ad-slot` diganti dengan milik kalian):

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="1234567890"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>
```

Untuk menyimpannya di variabel PHP, gunakan sintaks *nowdoc* agar tanda kutip di dalam kode tidak perlu di-escape:

```php
<?php
// adsense.php
$adsense = <<<'HTML'
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="1234567890"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>
     (adsbygoogle = window.adsbygoogle || []).push({});
</script>
HTML;
```

Lalu tampilkan di halaman mana pun:

```php
<?php include 'adsense.php'; ?>
<article>
  <h1>Judul artikel</h1>
  <?php echo $adsense; ?>
  <p>Isi artikel...</p>
</article>
```

Catatan: jangan mengubah isi kode iklan yang diberikan AdSense, dan jangan menaruh iklan di tempat yang memancing klik tidak sengaja. Keduanya melanggar kebijakan program dan bisa membuat akun dinonaktifkan.

Kalau ada pertanyaan, silakan tulis di kolom komentar.
