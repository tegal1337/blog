---
title: Tutorial Cara Menginstall NetbBeans di Ubuntu 18.04
date: '2019-10-04T14:13:00+07:00'
lastmod: '2019-10-04T14:13:00+07:00'
url: /tutorial-cara-menginstall-netbbeans-di-ubuntu-18-04/
author: Danang Avan M
categories:
- Java
- Tools
- Tutorial
- Tutorials
tags: []
description: Halloo dulur.. pada artikel kali ini saya ingin menjelaskan bagaimana cara menginstall NetBeans di Xubuntu. Sebelumnya saya ingin…
wp_id: 2681
authors:
- dalpan
---

[![](NetBeans-Tegal1337-0ca191.jpg)](NetBeans-Tegal1337-0ca191.jpg)

Halloo dulur.. pada artikel kali ini saya ingin menjelaskan bagaimana cara menginstall NetBeans di Xubuntu. Sebelumnya saya ingin menjelaskan apa itu NetBeans ?

NetBeans adalah aplikasi open-source Integrated Development Environment (IDE) yang digunakan untuk pengembangan Java, PHP, C++ dan bahasa pemrograman lainya.  
NetBeans dibuat menggunakan bahasa pemrograman Java, dan berjalan pada system operasi dengan JVM (Java Virtual Machine) termasuk Solaris, Mac OS dan Linux.

Untuk tutorial ini menjelaskan cara menginstal Netbeans IDE di Ubuntu 18.04. Instruksi yang sama berlaku untuk Ubuntu 16.04 dan distribusi berbasis Ubuntu apa pun, termasuk Kubuntu, Xubuntu, Linux Mint, dan Elementary OS

Langkah 1 :

**Menginstall Java OpenSDK**

NetBeans membutuhkan Java versi 8 atau diatasnya

```
$sudo apt update
$sudo apt install openjdk-8-jdk
```

Melihat versi Java :

```
$java -version
```

Nanti output nya akan seperti ini :

```
openjdk version "1.8.0_191"
OpenJDK Runtime Environment (build 1.8.0_191-8u191-b12-2ubuntu0.18.04.1-b12)
OpenJDK 64-Bit Server VM (build 25.191-b12, mixed mode)
```

Selanjutnya menginstall NetBeans IDE nya :

```
sudo snap install netbeans --classic
```

Output ketika penginstallan sudah selesai :

```
netbeans 11.1 from Apache NetBeansâœ“ installed
```

Untuk menjalankanya ketikan perintah di terminal :

```
$netbeans
```

Catatan :

Untuk menemukan informasi lebih lanjut tentang cara mengembangkan aplikasi menggunakan NetBeans IDE, kunjungi [halaman dokumentasi](https://netbeans.org/kb/index.html) Netbeans.
