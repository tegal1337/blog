---
title: 'Writeup Redmask CTF Chall: OSINT (A way to move on)'
date: '2020-12-04T18:00:00+07:00'
lastmod: '2021-02-03T19:28:09+07:00'
url: /writeup-redmask-ctf-chall-osint-a-way-to-move-on/
author: Danang Avan M
categories:
- CTF
- OSINT
tags: []
description: Writeup CTF Redmask Sebuah CTF OSINT(Open Source Intelegent) dengan challenge A way to move on pada sebuah soal…
wp_id: 2633
cover:
  image: Screenshot-2Bfrom-2B2021-01-20-2B23-17-21.png
  alt: 'Writeup Redmask CTF Chall: OSINT (A way to move on)'
  relative: true
authors:
- dalpan
---

Writeup CTF Redmask

[![](Screenshot-from-2021-01-20-23-17-21-12beed.png)](Screenshot-from-2021-01-20-23-17-21-9e230c.png)

Sebuah CTF OSINT(Open Source Intelegent) dengan challenge A way to move on pada sebuah soal di berikan sebuah account twitter <https://twitter.com/ayapi_tweet>dimana pada bio account tersebut terdapat sebuah link website [bajigur.tech](http://bajigur.tech/) dengan tampilan website seperti berikut : 

[![](Screenshot-from-2021-01-20-23-30-03-5529d0.png)](Screenshot-from-2021-01-20-23-30-03-f69aa4.png)

 

lalu kami mencoba untuk menggali informasi yang terdapat pada website tersebut dengan mengklik blog, pada news discovery setelah mencoba untuk memahami kembali pada website tersebut bahwa terdapat hubungan account user dengan gravatar. 

[![](Screenshot-from-2021-01-20-23-33-28-fce590.png)](Screenshot-from-2021-01-20-23-33-28-9a9658.png)

 

lalu kami mencoba menggunakan dig (DNS lookup) untuk mengecek website tersebut 

[![](Screenshot-from-2021-01-20-23-37-51-12a5b2.png)](Screenshot-from-2021-01-20-23-37-51-9549b7.png)

 

Pada terminal di atas setelah kita cek website tersebut terdapat sebuah username github dan kami mencoba untuk menggunakan tools dari website <https://en.gravatar.com/site/check/> dengan menginputkan username github ayapi4234.github.io sebagai g-email (ayapi4234@gmail.com) lalu klik check maka akan terdapat email hash tersebut

[![](Screenshot-from-2021-01-20-23-45-07-3a5a2e.png)](Screenshot-from-2021-01-20-23-45-07-1fd420.png)

untuk membuka nya kami mempaste email hash kedalam url gravatar

maka website akan direct ke halaman berikut dan terdapat link untuk menuju kesebuah halaman account pixiv.net (<https://www.pixiv.net/en/users/62252750>)

pada halaman akun user pixiv.ne terdapat sebuah foto yang berisikan flag pada CTF Redmask

 

 dan flag dari CTF OSINT :

redmask{starting_now_im_going_to_live_as_ayapi} 

jika writeup diatas kurang jelas kalian bisa cek di link YouTube saya

[https://www.youtube.com/watch?v=KXQ3z7BQPLQ](/)
