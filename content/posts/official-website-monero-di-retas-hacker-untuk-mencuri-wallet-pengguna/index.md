---
title: Official Website Monero Diretas Hacker untuk Mencuri Wallet Pengguna
date: '2019-11-20T17:30:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /official-website-monero-di-retas-hacker-untuk-mencuri-wallet-pengguna/
author: Danang Avan Maulana
categories:
- Cryptocurency
- News
tags: []
description: Kasus peretasan situs resmi Monero pada November 2019, ketika file CLI wallet untuk Linux dan Windows diganti versi berbahaya yang mencuri seed dan saldo wallet pengguna.
wp_id: 2670
authors:
- dalpan
---

[![](Screenshot_2019-11-21-Monero-titles-downloads-42e24b.png)](Screenshot_2019-11-21-Monero-titles-downloads-42e24b.png)

Dikutip dari The Hacker News, situs resmi proyek mata uang kripto Monero diretas. Peretas diam-diam mengganti file *binary* CLI wallet untuk Linux dan Windows yang tersedia untuk diunduh dengan versi berbahaya yang dirancang untuk mencuri isi wallet pengguna.

Peretasan ini terungkap ketika seorang [pengguna Monero](https://github.com/monero-project/monero/issues/6151) menyadari bahwa *hash* kriptografi file yang ia unduh dari situs resmi berbeda dengan hash yang tercantum di situs tersebut.

Tim Monero kemudian [mengonfirmasi](https://web.getmonero.org/2019/11/19/warning-compromised-binaries.html) bahwa situs resmi mereka, **getmonero.org**, menyajikan binary yang sudah dimodifikasi. Pengguna yang terdampak adalah yang mengunduh CLI wallet antara Senin, 18 November 2019 pukul 02:30 UTC sampai 16:30 UTC.

Saat berita ini diterbitkan, belum diketahui bagaimana peretas bisa membobol situs tersebut, dan berapa banyak pengguna yang kehilangan aset di wallet mereka.

Menurut analisis peneliti keamanan BartBlaze terhadap binary berbahaya tersebut, penyerang memodifikasi dan menyuntikkan beberapa fungsi baru yang dijalankan setelah pengguna membuka atau membuat wallet.

[![](monero-hacked-97660a.png)](monero-hacked-97660a.png)

Fungsi tersebut otomatis mengirim *seed* wallet pengguna (kunci rahasia yang memberi akses penuh ke wallet) ke server yang dikendalikan penyerang. Dengan seed itu, penyerang bisa menguras isi wallet korban dengan mudah.

> "As far as I can see, it doesn't seem to create any additional files or folders – it simply steals your seed and attempts to exfiltrate funds from your wallet," ungkap peneliti tersebut.

Setidaknya satu pengguna mengaku kehilangan sekitar $7.000 akibat kejadian ini:

> "I can confirm that the malicious binary is stealing coins. Roughly 9 hours after I ran the binary, a single transaction drained my wallet of all $7000," [tulis pengguna tersebut](https://www.reddit.com/user/moneromanz/). "I downloaded the build yesterday around 6 pm Pacific time."

Tim Monero menyarankan semua pengguna yang mengunduh pada rentang waktu tersebut untuk memeriksa hash file mereka:

> "It's strongly recommended to anyone who downloaded the CLI wallet from this website between Monday 18th 2:30 am UTC and 4:30 pm UTC, to check the hashes of their binaries," kata GetMonero.

> "If they don't match the official ones, delete the files and download them again. Do not run the compromised binaries for any reason."

Cara memverifikasi hash file di Windows, Linux, dan macOS dijelaskan rinci di [panduan resmi tim GetMonero](https://web.getmonero.org/resources/user-guides/verification-allos-advanced.html).

**Pelajaran dari kasus ini:** situs resmi pun bisa disusupi. Biasakan memverifikasi hash dan tanda tangan digital (misalnya GPG) setiap kali mengunduh software yang menyimpan aset atau data penting, terutama wallet kripto.

Saat berita ini ditulis, identitas peretas masih belum diketahui dan kasusnya masih diselidiki.

**(Danang Avan Maulana / Tegal1337)**
