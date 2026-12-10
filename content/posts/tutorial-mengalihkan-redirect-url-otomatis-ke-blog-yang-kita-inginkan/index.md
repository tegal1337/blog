---
title: Tutorial Mengalihkan (Redirect) Url Otomatis Ke Blog Yang Kita Inginkan
date: '2018-05-14T08:30:00+07:00'
lastmod: '2022-01-16T07:47:17+07:00'
url: /tutorial-mengalihkan-redirect-url-otomatis-ke-blog-yang-kita-inginkan/
author: Danang Avan M
categories:
- Tutorial
tags: []
description: Untuk sekian lamanya admin tak pernak nge post lagi, kali ini saya akan menjelaskan bagaimana cara mengalihkan otomatis…
wp_id: 3946
cover:
  image: export-2B-252829-2529.png
  alt: Tutorial Mengalihkan (Redirect) Url Otomatis Ke Blog Yang Kita Inginkan
  relative: true
authors:
- dalpan
---

Untuk sekian lamanya admin tak pernak nge post lagi, kali ini saya akan menjelaskan bagaimana cara mengalihkan otomatis url blog ke blog kita inginkan.  
Sebenernya fungsi redirect ini hampir sama seperti SEO.  
Masalah yang sering di hadapi ketika seseorang mempunyai blog lama dan ingin bermigrasi ke blog yang baru, namun tidak ingin kehilangan visitor mereka, Cara ini bisa kalian andalkan.

[![](export-2B-252829-2529.png)](export-2B-252829-2529.png)

Untuk tutorialnya cukup simpel, copy kode javascript di bawah ini

**&lt;script type=’text/javascript’&gt;**  
**var d='&lt;data:blog.url/&gt;’;**  
**d=d.replace(/.\*//[^/]\*/, ”);**  
**location.href = ‘https://www.dalpan.me‘;**  
**&lt;/script&gt;**

Pada url yang berwarna merah ganti dengan url kalian, Kemudian pastekan di bawah kode &lt;head&gt; tepat seperti waktu kalian mendaftar google adsense. untuk platform wordpress kalian bisa taruh di bagian header.php

Untuk script yang kedua, hampir mirip fungsinya sama script di atas. namun, script ini berfungsi mengalihkan semua halaman yang ada pada blog tersebut pada blog kita.

**&lt;script&gt;**  
**if(window.location.href == ‘http://bloglama.com‘)**  
**{**  
**window.location=”http://blogtujuan.com“;**  
**}**  
**&lt;/script&gt;**

Pastekan di antara kode &lt;head&gt; &lt;/head&gt;, Untuk tulisan yang berwarna merah ganti sesuai dengan blogmu.

dan untuk script yang ketiga ini cukup simpel

**&lt;meta content=’5;url=’https://www.dalpan.me‘ http-equiv=’refresh’/&gt;**

Kalian cukup pastekan di bagian &lt;head&gt; antara tag, Untuk angka 5 di atas itu merupapakan waktu landing otomatis redirect ke blog kita.

Mungkin itu saja yang bisa saya jelaskan. kurang lebihnya saya minta maaf.  
Sekian dan terima kasih
