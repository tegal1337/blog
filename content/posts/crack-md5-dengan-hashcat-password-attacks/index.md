---
title: Crack Md5 Dengan Hashcat – Password Attacks
date: '2020-11-29T06:28:00+07:00'
lastmod: '2021-02-07T17:10:50+07:00'
url: /crack-md5-dengan-hashcat-password-attacks/
author: "Ali Akbar"
categories:
- Hacking
- Kali Linux
- Password Attacks
- Tutorial
tags: []
description: yeah teman teman,kembali lagi bersama saya kali ini saya akan memberikan tutorial bagaimana cara crack Md5 ,nah…
wp_id: 2634
cover:
  image: image.png
  alt: Crack Md5 Dengan Hashcat – Password Attacks
  relative: true
authors:
- aliakbar1337
---

[![](image.png)](image.png)

yeah teman teman,kembali lagi bersama saya kali ini saya akan memberikan tutorial bagaimana cara crack Md5 ,nah seperti biasa saya akan jelaskan dulu apa itu hash dan apa itu Md5?

Hash adalah sebuah algoritma yang mengubah sebuah data informasi berupa huruf, angka atau karakter lainnya menjadi karakter terenkripsi dengan ukuran yang tetap, data yang sudah di enkripsi melalui fungsi hash tidak dapat dikembalikan atau didekripsi. Oleh karna itu, Hash bisa disebut dengan One Way Function atau bisa juga dikatakan enkripsi yang satu arah.

MD5 adalah salah satu dari serangkaian algortima message digest yang didesain oleh Profesor Ronald Rivest dari MIT (Rivest, 1994). Saat kerja analitik menunjukkan bahwa pendahulu MD5 — MD4 — mulai tidak aman, MD5 kemudian didesain pada tahun 1991 sebagai pengganti dari MD4 (kelemahan MD4 ditemukan oleh Hans Dobbertin).

nah itu adalah penjelasannya menurut wikipedia yah

okay langsung saja kita mulai bagaimana cara crack hash md5 dengan hashcat

nah bagi yang belum punya toolsnya bisa didownload disini [HashCat](https://hashcat.net/hashcat/)

okay sekarang saya asumsikan kalian udh pasang toolsnya yah

sekarang kita buat dulu contoh Md5 yang akan kita crack,oh iya ini menggunakan teknik bruteforce yah

jadi kalian siapin dulu wordlistnya.kalo mau pake wordlist bawaan kali linux juga bisa

dan juga pertama kita buat dulu contoh hash Md5 nya,seperti ini

```
echo -n "Password1" | md5sum | tr -d " -" >> hashes
echo -n "HELLO" | md5sum | tr -d " -" >> hashes
echo -n "MYSECRET" | md5sum | tr -d " -" >> hashes
echo -n "Test1234" | md5sum | tr -d " -" >> hashes
echo -n "P455w0rd" | md5sum | tr -d " -" >> hashes
```

```
#cat hashes
2ac9cb7dc02b3c0083eb70898e549b63    
eb61eead90e3b899c6bcbe27ac581660         
75b71aa6842e450f12aca00fdf54c51d     
2c9341ca4cf3d87b9e4eb905d6a3ec45      
958152288f2d2303ae045cffc43a02cd
```

okay setelah kita membuat hash nya sekarang kita langsung uji coba untuk cracking nya

kita langsung buka saja tools hashcatnya dan masukan perintah

```
hashcat -m 0 --potfile-disable hashes /usr/share/wordlists/rockyou.txt
```

[![](image-1.png)](image-1.png)

```
2ac9cb7dc02b3c0083eb70898e549b63:Password1       
eb61eead90e3b899c6bcbe27ac581660:HELLO           
75b71aa6842e450f12aca00fdf54c51d:P455w0rd        
2c9341ca4cf3d87b9e4eb905d6a3ec45:Test1234        
958152288f2d2303ae045cffc43a02cd:MYSECRET 
```

nah saya jelaskan sedikit untuk perintahnya,pada perintah **-m 0** adalah untuk memilih type hash nya

**0** artinya adalah Md5,untuk type lain bisa dilihat dengan perintah hashcat -h

dan untuk **–potfile-disable** adalah agar file cache yang kita gunakan sebelumya tidak terbaca

jika ingin membaca file cache sebelumnya bisa hapus perintah ini

dan mungkin ini akan membutuhkan waktu lama tergantung pada wordlist kalian,jika sudah berhasil menemukan password yg cocok,maka akan muncul seperti gambar diatas

woke,cukup sekian dulu untuk tutorial kali ini,jika ada yang ingin ditanyakan bisa lewat kolom komentar dibawah seperti biasa 😀
