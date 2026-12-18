---
title: 'Resolve /opt/lampp/bin/mysql.server: 260: kill: No such process'
date: '2019-10-20T14:09:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /resolve-opt-lampp-bin-mysql-server-260-kill-no-such-process/
author: Danang Avan Maulana
categories:
- Linux
- MYSQL
- Tutorial
tags: []
description: 'Penyebab error "/opt/lampp/bin/mysql.server: 260: kill: No such process" saat menjalankan XAMPP (LAMPP) di Ubuntu, dan cara mengatasinya dengan menghentikan layanan MySQL bawaan.'
wp_id: 2680
authors:
- dalpan
---

Ubuntu adalah salah satu platform yang nyaman untuk pengembangan perangkat lunak. Tapi, entah kamu baru mengenal Ubuntu atau sudah lama memakainya, error pasti sering ditemui. Artikel ini saya tulis karena ada teman yang bertanya soal pesan berikut yang muncul saat menjalankan LAMPP (XAMPP untuk Linux):

```text
/opt/lampp/bin/mysql.server: 260: kill: No such process
```

Akibatnya, phpMyAdmin tidak bisa dipakai.

[![](mysql-error-xampp-fa1a17.png)](mysql-error-xampp-fa1a17.png)

Web server Apache dari LAMPP berjalan normal, tapi database server (MySQL/MariaDB) dari LAMPP gagal dijalankan.

[![](phpmyadmin-access-denied-ubuntu-linux-efa6aa.png)](phpmyadmin-access-denied-ubuntu-linux-efa6aa.png)

## Apa penyebabnya?

Kemungkinan besar, layanan MySQL atau MariaDB bawaan Ubuntu (yang terpasang lewat `apt`) sudah berjalan lebih dulu dan memakai port 3306. MySQL milik LAMPP lalu gagal berjalan karena portnya sudah dipakai.

## Cara mengatasinya

1. **Cek status layanan MySQL bawaan sistem:**

   ```bash
   sudo systemctl status mysql
   ```

   [![](service-mysql-status-ce5a63.png)](service-mysql-status-ce5a63.png)

   Untuk memastikan proses mana yang memakai port 3306:

   ```bash
   sudo ss -ltnp | grep 3306
   ```

2. **Hentikan layanannya:**

   ```bash
   sudo systemctl stop mysql
   ```

   (Perintah lama `sudo service mysql stop` juga masih bisa dipakai.)

   [![](service-mysql-stop-3c6a29.png)](service-mysql-stop-3c6a29.png)

3. **Jalankan ulang LAMPP:**

   ```bash
   sudo /opt/lampp/lampp restart
   ```

   [![](menjalankan-xampp-di-ubuntu-linux-fb88ae.png)](menjalankan-xampp-di-ubuntu-linux-fb88ae.png)

Sampai di sini seharusnya semuanya sudah normal kembali.

Kalau kamu memang tidak memakai MySQL bawaan sistem, matikan agar tidak ikut berjalan setiap kali komputer dinyalakan:

```bash
sudo systemctl disable mysql
```
