---
title: Easy! how do i find open redirect
date: '2021-11-21T02:00:10+07:00'
lastmod: '2021-11-21T05:25:01+07:00'
url: /easy-how-do-i-find-open-redirect/
author: "Hasyim Asy'ari"
categories:
- Bug Bounty
tags:
- Bug Bounty
description: Ok bang, Saya disini akan share tips bagaimana mencari “bug” open redirect dengan mudah dilakukan hanya beberapa langkah…
wp_id: 3747
cover:
  image: Group-1-1-e1637485296932.png
  alt: Easy! how do i find open redirect
  relative: true
authors:
- hasyim
---

Ok bang, Saya disini akan share tips bagaimana mencari **“bug” open redirect** dengan mudah dilakukan hanya beberapa langkah saja.

### TOOLS

Tools yang saya gunakan

1. [subfinder](https://github.com/projectdiscovery/subfinder)
2. [httpx](https://github.com/projectdiscovery/httpx)
3. [waybackurls](https://github.com/tomnomnom/waybackurls)

### POC (Piye O Carane)

Kemudian untuk POC sendiri bisa diikuti seperti dibawah

Sebenarnya untuk mencari bug ini bisa digunakan one linear untuk perintahnya namun untuk mudah demengerti *semoga harimu menyenagkan* saya buatkan perlangkah:

- Mendapatkan subdomain  
  `subfinder -d redacted.com -all -o subsredacted.txt`
- Memeriksa protocol  
  `cat subsredacted.txt | httpx -o protoredacted.txt`
- Mengambil semua url yang diketahui oleh tools waybackurls  
  `cat protoredacted.txt | waybackurls > allurlredacted.txt`
- Mencari url yang tedapat “=http”  
  `cat allurlredacted.txt | grep "=http"`  
  ![](cat.png)  
  gambar.1 result mencari key =http

Yah sudah sampai langkah terakhir tinggal kalian analisa / cek lagi pada result dari grep tersebut adakah yang rentan terhadap Open Redirect atau tidak.

Seperti contoh :

Saya mendapatkan full url seperti contoh gambar.1 diatas  
`https://sub.redacted.com/?paramter=https:/redacted.com/xxxxx`

kemudian ganti value paramternya ke website attacker

`https://sub.redacted.com/?paramter=https:/evil.com`

And Boom Found Open Redirect!

BUG REPORTED

TIPS

Reference One Linear for open redirect

<https://github.com/dwisiswant0/awesome-oneliner-bugbounty#open-redirect>

Thanks,
