---
title: Deep Dive into Subdomain Takeover
date: '2025-02-26T07:37:28+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /deep-dive-into-subdomain-takeover/
author: Danang Avan Maulana
categories:
- Bug Bounty
- Infosec
tags:
- Bug Bounty
- Infosec
- Subdomain Takeover
description: 'Panduan subdomain takeover dari dasar, mulai dari bedanya dengan DNS takeover, enumerasi subdomain, deteksi dangling DNS, studi kasus Niceboard, sampai mitigasinya.'
wp_id: 4824
cover:
  image: Deep-Dive-Subdomain-Takeover.jpg
  alt: Deep Dive into Subdomain Takeover
  relative: true
authors:
- dalpan
---

## Introduction

Yo, lurr! Kali ini kita bahas sesuatu yang sudah sering gue temukan di program bug bounty: subdomain takeover. Artikel ini membahas apa itu subdomain takeover, bedanya dengan DNS takeover, cara mendeteksi dan mengeksploitasinya, studi kasus, serta mitigasinya. Artikel ini ditujukan untuk yang baru memahami dasar-dasar IT security.

## What is Subdomain Takeover?

Subdomain takeover terjadi ketika sebuah subdomain masih punya DNS record yang mengarah ke layanan pihak ketiga (misalnya GitHub Pages, Heroku, S3, atau platform SaaS), padahal akun atau resource di layanan itu sudah dihapus. Jika attacker berhasil mengklaim resource tersebut, ia mengendalikan konten subdomain itu sepenuhnya, dan bisa memakainya untuk phishing, menyebarkan payload berbahaya, mencuri cookie yang berlaku untuk domain induk, hingga *credential harvesting*.

## Difference Between Subdomain Takeover and DNS Takeover

Subdomain takeover sering disamakan dengan DNS takeover. Bedanya:

- **Subdomain takeover**: terjadi karena *dangling DNS record* (CNAME, ALIAS, A, atau NS) yang masih menunjuk ke resource yang sudah tidak ada. DNS-nya sendiri tidak diretas; attacker hanya mengklaim resource tujuannya.
- **DNS takeover**: attacker mengambil alih server DNS atau akun pengelola DNS, atau mengubah record tanpa izin, biasanya akibat kredensial bocor atau salah konfigurasi.

## Identifying Subdomain Takeover Vulnerabilities

### 1. Subdomain Enumeration

Kumpulkan daftar subdomain dengan beberapa tool sekaligus, lalu hapus duplikatnya:

```
subfinder -d target.com | tee subdomains.txt
assetfinder --subs-only target.com >> subdomains.txt
amass enum -passive -d target.com >> subdomains.txt
sort -u subdomains.txt -o subdomains.txt
```

### 2. Checking for Dangling DNS Records

Gunakan `dig`, `host`, atau `nslookup` untuk melihat ke mana subdomain menunjuk:

```
dig CNAME sub.target.com
host sub.target.com
nslookup sub.target.com
```

![](Screenshot-2025-02-26-213238.png)

Perhatikan subdomain yang CNAME-nya mengarah ke layanan pihak ketiga. Tanda kuat dangling record: CNAME-nya menunjuk ke nama yang sudah tidak ada (*resolve* `NXDOMAIN`), atau layanannya membalas dengan pesan seperti "no such app" atau "there isn't a GitHub Pages site here".

### 3. Verifying Takeover Possibility

Cek respons HTTP subdomain tersebut:

```
curl -s http://sub.target.com | head -n 20
```

Kode status saja, misalnya `404`, tidak cukup untuk menyimpulkan subdomain bisa di-takeover. Yang dicari adalah *fingerprint* berupa pesan error khas dari layanan tertentu yang menandakan resource-nya tidak ada.

Cocokkan fingerprint tersebut dengan daftar di proyek [Can I Take Over XYZ?](https://github.com/EdOverflow/can-i-take-over-xyz) untuk tahu layanan mana yang masih bisa diklaim ulang. Beberapa temuan layanan baru juga dibahas di:

- [Issue #434](https://github.com/EdOverflow/can-i-take-over-xyz/issues/434)
- [Issue #433](https://github.com/EdOverflow/can-i-take-over-xyz/issues/433)
- [Issue #429](https://github.com/EdOverflow/can-i-take-over-xyz/issues/429)

## Subdosec: Automated Subdomain Takeover Scanning

Untuk deteksi otomatis, salah satu platform yang bisa dipakai adalah [Subdosec](https://subdosec.vulnshot.com/). Platform ini memindai subdomain untuk mencari potensi takeover, baik secara publik maupun privat.

### Fitur Subdosec:

- **Pemindaian Subdomain Takeover**: Pengguna dapat memindai subdomain mereka untuk mendeteksi potensi takeover.
- **Database Kerentanan Publik**: Menyediakan daftar subdomain yang diketahui rentan terhadap pengambilalihan.
- **Kontribusi Fingerprint**: Memungkinkan komunitas untuk berkontribusi dalam memperbarui daftar layanan rentan.
- **Integrasi dengan Tools** : Bisa digunakan bersama `subfinder`, `httpx`, dan tools lainnya untuk hasil yang lebih akurat.

Dengan Subdosec, pentester dan security researcher bisa menemukan potensi takeover tanpa mengecek manual satu per satu. Hasil otomatis tetap perlu diverifikasi manual.

## Exploiting Subdomain Takeover

Jika subdomain mengarah ke resource pihak ketiga yang sudah tidak ada, langkah pembuktiannya:

1. **Verifikasi bahwa layanan terkait bisa diklaim ulang**
   - Buka situs layanan terkait dan coba daftar dengan nama yang sama.
   - Cek dokumentasi layanan terkait apakah memungkinkan untuk mengklaim kembali subdomain yang tidak aktif.
2. **Melakukan klaim terhadap layanan yang tersedia**
   - Buat akun baru dan klaim layanan dengan nama subdomain yang sama.
   - Deploy halaman baru untuk menguji kontrol penuh atas subdomain.
3. **Pembuktian yang aman untuk laporan**
   - Untuk bug bounty, cukup pasang halaman HTML sederhana berisi teks PoC (misalnya username kamu) di path yang tidak mencolok.
   - Jangan memasang halaman phishing atau script yang mengambil data pengguna. Cukup jelaskan dampak potensialnya, seperti phishing atau pencurian cookie, di laporan.

## Case Studies

### Subdomain Takeover pada Niceboard.co

Niceboard adalah platform *job board* yang memungkinkan pengguna menghubungkan subdomain mereka ke `app.niceboard.co`. Jika pengguna menghapus job board-nya tapi CNAME-nya tidak dihapus, subdomain itu bisa diambil alih.

#### Langkah Eksploitasi

- **Identifikasi subdomain yang masih menunjuk ke** `app.niceboard.co` **atau IP** `173.255.233.147`**.**

```
vulnerable.example.com. 300 IN      CNAME   app.niceboard.co.
app.niceboard.co.       60      IN      A       173.255.233.147
```

- **Akses subdomain dan lihat responsnya.** Jika muncul redirect ke domain lain atau pesan error khas Niceboard, itu indikasi subdomain tidak lagi terhubung ke job board mana pun.

![](Screenshot-2025-02-26-215228.png)

- **Klaim subdomain dengan membuat akun baru di Niceboard dan menambahkan custom domain yang sama.**

![](390774546-22cfe57c-bde7-4ec5-abbb-9ccf8865bcc1.png)

![](390776636-7ebcc6c8-df1e-4d3b-b4e8-8f3b3cbea93b.png)

## Prevention Best Practices

- **Hapus DNS record lebih dulu**: saat mematikan layanan pihak ketiga, hapus CNAME-nya sebelum atau bersamaan dengan menghapus resource di layanan tersebut.
- **Audit DNS secara rutin**: hapus CNAME atau A record yang mengarah ke layanan atau IP cloud yang sudah tidak dipakai.
- **Pantau dangling record secara otomatis**: gunakan tool seperti `subzy`, `subjack`, atau template takeover di `nuclei`.
- **Aktifkan verifikasi kepemilikan domain**: banyak layanan (GitHub Pages, misalnya) menyediakan verifikasi domain agar akun lain tidak bisa mengklaim domain kamu.
- **Hindari wildcard DNS** yang mengarah ke layanan pihak ketiga, karena memperbesar peluang takeover.
- **Batasi scope cookie**: jangan set cookie sesi untuk seluruh `.domain.com` jika tidak perlu, agar subdomain yang diambil alih tidak bisa mencurinya.

## Conclusion

Subdomain takeover adalah ancaman nyata yang sering diabaikan perusahaan. Dengan memahami cara deteksi dan eksploitasinya, serta mengelola DNS dengan disiplin, risiko ini bisa ditekan seminimal mungkin. Semoga bermanfaat!

Stay safe & happy hunting, lurr!
