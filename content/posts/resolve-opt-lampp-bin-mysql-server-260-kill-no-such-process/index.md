---
title: 'Resolve /opt/lampp/bin/mysql.server: 260: kill: No such process'
date: '2019-10-20T14:09:00+07:00'
lastmod: '2019-10-20T14:09:00+07:00'
url: /resolve-opt-lampp-bin-mysql-server-260-kill-no-such-process/
author: Danang Avan M
categories:
- Linux
- MYSQL
- Tutorial
tags: []
description: Sebelumnya saya ingin membahas sedikit mengenai UbuntuUbuntu dalah platform terbaik untuk software development sejauh yang saya tahu. Kamu…
wp_id: 2680
authors:
- dalpan
---

Sebelumnya saya ingin membahas sedikit mengenai Ubuntu  
Ubuntu dalah platform terbaik untuk software development sejauh yang saya tahu. Kamu mungkin baru mengenal Ubuntu, atau kamu  mungkin udah lama mengenalnya, namun error pasti sering kali terjadi. Pada artikel ini saya tulis karena ada teman saya yang bertanya masalah pesan

> “/opt/lampp/bin/mysql.server: 260: kill: No such process”

yang muncul di terminalnya saat menjalankan LAMPP.  
Dampkanya phpmyadmin tidak dapat berfungsi.  
[![](mysql-error-xampp-fa1a17.png)](mysql-error-xampp-fa1a17.png)  
Local server (LAMPP) Berjalan lancar tapi server database (Apache atau Mariadb) tidak.

[![](phpmyadmin-access-denied-ubuntu-linux-efa6aa.png)](phpmyadmin-access-denied-ubuntu-linux-efa6aa.png)

Apa penyebabnya ?

Kemungkinan besar, Mysql service sudah berjalan sebelumnya. dan yang pasti service gak bisa berjalan 2 kali

Terus cara mengatasinya ?

- Chek mysql service status

  [![](service-mysql-status-ce5a63.png)](service-mysql-status-ce5a63.png)
- Stop service menggunakan command “service mysql stop”

  [![](service-mysql-stop-3c6a29.png)](service-mysql-stop-3c6a29.png)
- Restart xampp dengan command “sudo /opt/lampp/lampp start

  [![](menjalankan-xampp-di-ubuntu-linux-fb88ae.png)](menjalankan-xampp-di-ubuntu-linux-fb88ae.png)

   Sampai disini seharusnya sudah normal kembali

  Sekian terima kasih 🙂
