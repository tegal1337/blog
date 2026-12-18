---
title: Tutorial Cara Menginstal NetBeans di Ubuntu 18.04
date: '2019-10-04T14:13:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-cara-menginstall-netbbeans-di-ubuntu-18-04/
author: Danang Avan Maulana
categories:
- Java
- Tools
- Tutorial
- Tutorials
tags: []
description: Cara menginstal Apache NetBeans IDE di Ubuntu dan turunannya (Xubuntu, Kubuntu, Linux Mint) lewat Snap, termasuk menyiapkan Java JDK.
wp_id: 2681
authors:
- dalpan
---

[![](NetBeans-Tegal1337-0ca191.jpg)](NetBeans-Tegal1337-0ca191.jpg)

Di artikel ini saya menjelaskan cara menginstal NetBeans di Ubuntu. Sebelumnya, apa itu NetBeans?

**NetBeans** (sekarang bernama **Apache NetBeans**) adalah IDE (*Integrated Development Environment*) open source untuk pengembangan Java, PHP, C/C++, dan bahasa pemrograman lainnya. NetBeans dibuat dengan Java, sehingga bisa berjalan di sistem operasi apa pun yang punya JVM (*Java Virtual Machine*), seperti Windows, macOS, dan Linux.

Tutorial ini ditulis untuk Ubuntu 18.04, tapi langkah yang sama berlaku untuk versi Ubuntu lain dan distro turunannya seperti Kubuntu, Xubuntu, Linux Mint, dan elementary OS.

## Langkah 1: Instal Java JDK

NetBeans membutuhkan Java Development Kit (JDK).

```bash
sudo apt update
sudo apt install openjdk-8-jdk
```

Cek versi Java yang terpasang:

```bash
java -version
```

Hasilnya kurang lebih seperti ini:

```text
openjdk version "1.8.0_191"
OpenJDK Runtime Environment (build 1.8.0_191-8u191-b12-2ubuntu0.18.04.1-b12)
OpenJDK 64-Bit Server VM (build 25.191-b12, mixed mode)
```

> **Catatan pembaruan:** versi NetBeans saat artikel ini ditulis bisa berjalan dengan Java 8. Versi Apache NetBeans terbaru membutuhkan JDK yang jauh lebih baru. Di Ubuntu versi baru, pasang JDK bawaan distro dengan `sudo apt install default-jdk`, lalu cek kebutuhan minimum JDK di halaman rilis NetBeans.

## Langkah 2: Instal NetBeans

```bash
sudo snap install netbeans --classic
```

Jika berhasil, akan muncul pesan seperti:

```text
netbeans 11.1 from Apache NetBeans ✓ installed
```

Versi yang terpasang akan mengikuti versi terbaru di Snap Store.

## Langkah 3: Jalankan NetBeans

Jalankan dari menu aplikasi, atau ketik di terminal:

```bash
netbeans
```

Untuk informasi lebih lanjut tentang cara mengembangkan aplikasi dengan NetBeans, kunjungi [dokumentasi resmi Apache NetBeans](https://netbeans.apache.org/).
