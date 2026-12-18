---
title: Hacking SSH Dengan Medusa Hydra Dan Ncrack  – Password Attacks
date: '2020-11-28T16:53:00+07:00'
lastmod: '2021-02-03T19:27:04+07:00'
url: /hacking-ssh-dengan-medusa-hydra-dan-ncrack-password-attacks/
author: "Ali Akbar"
categories:
- Hacking
- Kali Linux
- Password Attacks
- Tutorial
tags: []
description: okay teman teman kali ini saya akan memberikan tutorial cara bruteforce ssh oh ya,apasih itu bruteforce? bruteforce…
wp_id: 2635
cover:
  image: ssh.png
  alt: Hacking SSH Dengan Medusa Hydra Dan Ncrack  – Password Attacks
  relative: true
authors:
- aliakbar1337
---

[![](ssh.png)](ssh.png)

okay teman teman kali ini saya akan memberikan tutorial cara bruteforce ssh

oh ya,apasih itu bruteforce?

bruteforce ada salah satu teknik hacking untuk meretas password dengan cara mencoba beberapa sandi yang telah dikumpulkan dan menjadi list

oke,sebelum itu disini saya bingung mau gunain tools apa untuk bikin tutorial

karena saya orangnya ga mau pusing yaudah saya bikin aja semuanya tools brutefoce yang saya tau dikali linux 😀

sekarang ayo,kita mulai tutorialnya

disini saya umpamakan kalian udah install salah satu dari tools ini ya

sekarang langsung kita coba,pertama kita gunakan medusa dulu yah,mari kita masuk keterminal dan ketikan perintah

```
medusa -u msfadmin -P pass.txt -h 10.10.10.10 192.168.43.57 -M ssh
```

[![](medusa.png)](medusa.png)

dan untuk perintah **-u** itu untuk single user dan jika kalian ingin menggunakan list user maka gunakan –**U** dan untuk perintah -P adalah untuk list passwordnya untuk -h adalah host atau target kalian dan -M untuk service yang ingin diserang

okay sekarang dengan hydra

```
hydra -l msfadmin -P pass.txt 192.168.43.57 ssh
```

[![](hydra.png)](hydra.png)

ini perintahnya hampir sama seperti pada medusa hanya berbeda huruf saja **-l** untuk singe user dan **-L** untuk list user

dan sekarang yang terakhir,kita akan menggunakan Ncrack

```
ncrack -vv -u msfadmin -P pass.txt 192.168.43.57:22
```

[![](ncrack.png)](ncrack.png)

nah untuk ncrack perintah yang digunain juga sama aja,cuma ada tambahan sedikit aja

pada perintah **-vv** adalah untuk verbose dan juga pada belakang host ada angka **22** itu adalah port yang digunakan pada ssh

nah pada tutorial kali ini cukup simple kan.yaudah kita sampe sini dulu aja yah 😀

jika ada yang ingin ditanyakan bisa lewat kolom komentar dibawah ini
