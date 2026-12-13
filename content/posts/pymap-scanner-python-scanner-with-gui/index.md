---
title: Pymap-Scanner | Python Scanner with GUI
date: '2018-03-10T11:15:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /pymap-scanner-python-scanner-with-gui/
author: Danang Avan Maulana
categories:
- Tools
tags: []
description: Pymap-Scanner, port scanner berbasis Python dengan antarmuka GUI yang memakai Nmap di belakang layar. Fitur, kebutuhan modul, dan catatan kompatibilitasnya.
wp_id: 3968
authors:
- dalpan
---

[![](at-a7b107.png)](at-8fb63d.png)

Pymap-Scanner adalah *port scanner* berbasis Python dengan antarmuka grafis (GUI). Di belakang layar, tool ini memanggil Nmap, sehingga cocok untuk yang ingin memakai Nmap tanpa menghafal parameter di terminal.

### Fitur

1. GUI sederhana
2. Mode pemindaian cepat (*speed scan*)
3. Pemindaian layanan tertentu (*custom services*)
4. Kontrol penuh oleh pengguna
5. Penanganan error
6. Parameter-parameter Nmap yang sering dipakai

### Kebutuhan

- Modul Python: `PyQt4` dan `python-nmap`
- Nmap terpasang di sistem
- `xsltproc` (untuk mengubah hasil scan XML Nmap menjadi HTML)

> **Catatan pembaruan:** tool ini dibuat untuk Python 2 dan PyQt4, keduanya sudah tidak didukung lagi. Paket PyQt4 juga sudah tidak tersedia di repository distro modern, dan tautan unduhan aslinya sudah tidak aktif. Kalau butuh port scanner dengan GUI hari ini, pakai **Zenmap**, GUI resmi Nmap yang sudah diperbarui ke Python 3.

Selalu gunakan port scanner hanya pada sistem milik sendiri atau yang sudah memberi izin tertulis.
