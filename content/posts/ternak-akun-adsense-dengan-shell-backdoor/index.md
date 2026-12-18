---
title: Ternak Akun Adsense Dengan Shell Backdoor
date: '2018-07-23T16:22:00+07:00'
lastmod: '2018-07-23T16:22:00+07:00'
url: /ternak-akun-adsense-dengan-shell-backdoor/
author: Danang Avan Maulana
categories:
- Adsense
- Blogging
- Tutorial
tags: []
description: Untuk kali ini saya tidak akan menjelaskan mengenai apa itu Adsense, karena sudah di jelaskan di artikel sebelumnya.…
wp_id: 2696
authors:
- dalpan
---

Untuk kali ini saya tidak akan menjelaskan mengenai apa itu Adsense, karena sudah di jelaskan di artikel sebelumnya. So disini saya akan menjelaskan bagaimana cara memperoleh sebuah bahkan sampai puluhan akun adsense dengan cara ilegal menggunakan website orang lain.

Yang kita butuhkan disini hanyalah akses shell backdoor yang sudah ternanam di sebuah website, Untuk kalian kalangan underground pasti sudah mengetahuinya. Untuk kalian yang masih awan bisa searching diberbagai tempat seputar apa itu shell backdoor itu.

Saya akan menjelaskan beberapa methode nya disini, kalian bisa pilih yang manapun kalian suka.

Untuk yang pertama :

Menggunakan shell backdoor yang mempunyai fitur auto edit user, seperti IndoXploit Shell ataupun yang lainya. Untuk methode yang satu ini kita fokus ke website dengan platform wordpress maupun joomla.  
Methode ini cukup simple, karena kita hanya mengganti user pass sebuah website dengan bantuan fitur auto edit user. Setelah itu login seperti biasa ke dashboard admin dan daftar adsense seperti biasanya di adsense.com

Untuk yang kedua :

Disini kita menggunakan mini shell backdoor. Kenapa mini ? karena sudah banyak kasus tentang website yang tidak bisa di tanami dengan shell-shel besar seperti IndoXploit C99 ataupun yang lainya. So ada bahan lagi yang kita butuhkan disini yaitu adminer. Kalian bisa download di adminer.org  
Upload di shell kalian terus akses adminer.php nya. Untuk mendapatkan user pass databasenya jika platform wordpress kalian bisa lihat di wp-config.php. Untuk joomla config.php.  
Setelah itu reset pass nya dengan cara merubah email admin dengan email kalian. Kemudian login dan daftarkan adsense seperti biasa.

Untuk yang ketiga :

Sama seperti cara ke satu dan kedua, namun disini targetnya adalah website builder ataun non cms  
So kita tidak perlu repot-repot change pass usernya. Namun biasanya website jenis ini menggunakan PHP untuk build nya. Maka dari itu kita harus merubah kode adsense ke dalam variabel PHP  
Untuk tutorial PHP Adsense kalian bisa baca di sini **[Insert Google Adsense Code In PHP Script](https://www.tegal-1337.com/2018/07/insert-google-adsense-code-in-php-script.html)**

Untuk videonya kalian bisa lihat dibawah ini :

<iframe allowfullscreen="allowfullscreen" data-thumbnail-src="https://i.ytimg.com/vi/4oFjWr-QoFs/0.jpg" frameborder="0" height="400" loading="lazy" src="https://www.youtube.com/embed/4oFjWr-QoFs?feature=player_embedded" width="450"></iframe>

Mungkin itu saja yang bisa saya jelaskan.. Kurang lebihnya kalian bertanya dengan cara berkomentar di bawah. Terima kasih
