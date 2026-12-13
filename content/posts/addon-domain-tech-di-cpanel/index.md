---
title: Addon Domain .tech di cPanel
date: '2018-04-26T09:32:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /addon-domain-tech-di-cpanel/
author: Danang Avan Maulana
categories:
- Tutorial
tags: []
description: Pengertian addon domain di cPanel, keuntungannya, dan cara menambahkan domain kedua (misalnya .tech) ke satu akun hosting lalu mengarahkan name server-nya.
wp_id: 3947
cover:
  image: tech-domains-logo-1.png
  alt: Addon Domain .Tech Di cPanel
  relative: true
authors:
- dalpan
---

[![](tech-domains-logo-1.png)](tech-domains-logo-1.png)

Melanjutkan artikel sebelumnya tentang domain .tech, kali ini saya berbagi cara memasang domain .tech di hosting cPanel dengan memanfaatkan fitur **Addon Domains**. Sebelum masuk ke langkahnya, saya jelaskan dulu apa itu addon domain dan apa keuntungannya.

**Addon domain** adalah fitur untuk menambahkan domain baru ke sebuah akun hosting, sehingga satu hosting bisa dipakai untuk dua domain atau lebih. Domain tambahan ini bisa dipakai untuk website yang sama sekali berbeda dari domain utama, karena file-nya disimpan di folder (*document root*) yang terpisah.

Keuntungan memakai addon domain:

1. Tidak perlu membuat akun hosting baru untuk setiap domain.
2. Semua domain berbagi sumber daya hosting yang sama (ruang penyimpanan, *bandwidth*, dan lainnya). Ini juga berarti satu situs yang ramai atau terkena masalah bisa memengaruhi situs lain di akun yang sama.
3. Addon domain bisa punya akun FTP, statistik, dan email sendiri.
4. Addon domain bisa diakses lewat beberapa alamat. Misalnya domain utama kalian `web1.com` dan domain tambahan `web2.com`, maka `web2.com` juga bisa terbuka lewat subdomain atau folder di domain utama, misalnya `web2.web1.com`.

Catatan: addon domain tidak punya akses cPanel sendiri. Semua pengaturannya dilakukan dari cPanel domain utama.

## Langkah 1: Tambahkan domain di cPanel

Login ke cPanel. Saya memakai hosting HostGator, jadi tampilannya mungkin sedikit berbeda dengan hosting kalian, tapi fungsinya sama.

[![](addon1.png)](addon1.png)

Pilih **Addon Domains**, lalu tulis nama domain kalian. Kolom *Subdomain* dan *Document Root* biarkan sesuai isian otomatis.

> **Catatan pembaruan:** di sebagian versi cPanel terbaru, menu *Addon Domains* sudah digabung ke menu **Domains**. Klik **Create A New Domain**, lalu hilangkan centang *Share document root* agar domain baru punya folder sendiri.

[![](adddon.png)](adddon.png)

## Langkah 2: Arahkan name server domain

Sampai di sini, domain sudah ditambahkan di hosting. Langkah berikutnya adalah mengarahkan **name server** domain ke hosting agar domain aktif.

Login ke panel tempat kalian membeli domain. Untuk domain .tech saat itu panelnya di `controlpanel.tech`. Di registrar lain tampilannya berbeda, tapi langkahnya mirip.

[![](adddonss.png)](adddonss.png)

Urutannya:

- **Manage Orders → List Orders**
- Pilih nama domain kalian
- Klik **Name Servers**

[![](sydsg.png)](sydsg.png)

Isi dengan name server hosting kalian, misalnya:

```text
ns1.hosting.org
ns2.hosting.org
```

Name server hosting biasanya tercantum di email aktivasi hosting atau di halaman informasi akun cPanel. Bisa juga dicek dengan `whois` atau `dig NS` pada domain utama di hosting tersebut.

Klik **Update Name Servers**. Perubahan name server butuh waktu untuk menyebar ke seluruh internet (*propagasi DNS*), biasanya beberapa jam dan paling lama sekitar 1×24 hingga 2×24 jam.

Kalau ada langkah yang masih kurang jelas, silakan tulis di kolom komentar.
