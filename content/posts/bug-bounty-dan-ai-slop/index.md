---
title: "Bug Bounty di Era AI Slop: Ketika Laporan Jadi Murah, Kepercayaan Jadi Mahal"
date: 2026-12-11T09:00:00+07:00
url: /bug-bounty-dan-ai-slop/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Bug Bounty, Opini]
tags: [Bug Bounty, AI, AI Slop, Opini, Open Source, Triage]
description: "Opini soal banjir laporan AI slop di bug bounty: program yang tutup, bounty yang dipangkas, aturan platform yang makin ketat, dan kenapa di era ini mata uang hunter bukan lagi jumlah laporan, melainkan bukti."
cover:
  image: cover.png
  alt: "Tumpukan laporan bug bounty bertanda slop dengan satu laporan valid"
  relative: true
---

Bug bounty dibangun di atas satu asumsi yang jarang diucapkan: **membuat laporan itu butuh usaha.**

Untuk bisa melaporkan sebuah bug, seseorang harus membaca kode atau menguji aplikasi, memahami alurnya, mereproduksi masalah, lalu menuliskannya dengan cukup jelas supaya orang lain bisa mengikuti. Usaha itu berfungsi sebagai filter alami. Orang yang tidak mengerti biasanya berhenti di tengah jalan.

AI generatif menghapus filter itu. Sekarang siapa pun bisa menghasilkan laporan yang *terdengar* teknis, lengkap dengan judul severity Critical, langkah reproduksi, potongan kode, dan rekomendasi perbaikan, dalam hitungan detik, tanpa pernah menjalankan satu baris pun. Hasilnya punya nama: **AI slop**.

Dan sepanjang 2026, dampaknya mulai terasa di mana-mana.

## Kronologi: dari keluhan jadi penutupan

Fenomena ini tidak datang tiba-tiba. Polanya bisa dilacak cukup jelas:

- **Akhir 2024.** Pengelola triage keamanan di ekosistem Python mulai mengeluhkan naiknya laporan keamanan yang "sangat berkualitas rendah, spam, dan hasil halusinasi LLM" ke proyek open source. Sarannya waktu itu sudah keras: laporan seperti ini sebaiknya diperlakukan seolah-olah berniat jahat, meskipun pengirimnya tidak bermaksud begitu.
- **Pertengahan 2025.** Maintainer curl mencatat sekitar 20% laporan yang masuk ke program bounty mereka adalah AI slop, sementara yang benar-benar valid hanya sekitar 5%. Ia menyebutnya *death by a thousand slops*.
- **Januari 2026.** curl menghentikan program bug bounty-nya per 31 Januari. Program itu sudah berjalan sekitar enam tahun, membayar sekitar USD 86 ribu, dan menghasilkan 78 kerentanan yang dikonfirmasi dan diperbaiki. Alasannya bukan kekurangan dana, melainkan untuk **menghapus insentif** bagi laporan yang tidak diriset dengan benar.
- **Maret 2026.** Bugcrowd melaporkan antrean laporan mereka naik lebih dari 334% dalam tiga minggu. Mereka menamai polanya *sloptimism*: laporan yang dibuat cepat dan penuh harap, oleh orang yang lebih percaya pada LLM daripada pada bukti.
- **April 2026.** Nextcloud menghentikan sementara programnya karena lonjakan laporan berkualitas rendah. HackerOne menghentikan sementara penerimaan laporan baru di Internet Bug Bounty (IBB).
- **Mei 2026.** Bounty IBB dipangkas lebih dari 75%. Laporan Critical yang sebelumnya dihargai USD 9.250 turun menjadi USD 2.257. Di minggu yang sama, pencipta Linux menyebut mailing list keamanan Linux "hampir tidak bisa dikelola lagi" karena laporan duplikat hasil bantuan AI.
- **Oktober 2026.** Google menghentikan penerimaan laporan kerentanan produk di program bounty open source-nya (OSS VRP), setelah sebelumnya memperingatkan soal laporan AI yang memuat jalur eksploitasi karangan dan klaim fungsi rentan yang ternyata tidak bisa dijangkau.

Dalam kurang dari dua tahun, AI slop berubah dari keluhan di blog maintainer menjadi alasan program-program besar ditutup, dijeda, atau dipangkas.

## Kenapa ini terjadi: ekonomi yang timpang

Masalah intinya bukan "AI itu jelek". Masalahnya adalah **ketimpangan biaya**.

Bagi pengirim, biaya membuat laporan nyaris nol. Satu prompt, satu salin-tempel, kirim. Kalau ditolak, tidak ada yang hilang. Kalau beruntung, dapat bayaran. Bug bounty berubah jadi lotre yang tiketnya gratis.

Bagi penerima, biaya memverifikasi tetap sama, bahkan lebih besar. Laporan AI biasanya panjang, rapi, dan meyakinkan, sehingga butuh waktu lebih lama untuk membuktikan bahwa isinya kosong. Maintainer harus membaca kode yang dirujuk, mencoba reproduksi yang tidak jalan, lalu menjelaskan kenapa laporannya salah. Di proyek open source, yang melakukan ini sering kali relawan.

Ketika satu pihak bisa memproduksi tanpa biaya dan pihak lain harus memeriksa dengan biaya penuh, sistemnya pasti ambruk. Bukan karena satu laporan buruk, tapi karena **volume**.

## Tapi AI bukan musuhnya

Di sinilah ceritanya jadi lebih menarik. Proyek yang paling vokal melawan AI slop justru menjadi bukti terbaik bahwa AI *bisa* sangat berguna.

Seorang peneliti independen memakai sejumlah tool analisis kode berbasis AI untuk memindai curl. Hasilnya bukan slop: sekitar 50 perbaikan langsung di-merge dari laporannya, dan maintainer curl menyebut beberapa temuannya "benar-benar luar biasa". Belakangan, maintainer curl menyampaikan di FOSDEM bahwa proyeknya sudah memperbaiki lebih dari 100 masalah yang ditemukan dengan tool AI, termasuk bug yang tidak tertangkap metode lain.

Bedanya di mana? Di **manusia di belakangnya**. Peneliti itu memilah, memverifikasi, dan hanya mengirim temuan yang benar. Maintainer curl sendiri merangkumnya dengan tepat: tool AI bisa menemukan bug dengan cara yang kadang terasa ajaib, tapi tetap butuh otak manusia untuk memutuskan mana yang nyata, valid, dan penting.

Belakangan polanya bahkan mulai berbalik. Maintainer curl menyebut proyeknya berhenti menerima slop dan justru mendapat banyak laporan bagus yang dibuat dengan bantuan AI. Platform besar juga mengakui adanya kenaikan laporan berbantuan AI yang berkualitas.

Tapi perhatikan ironinya: keluhan Linux bukan soal laporan sampah, melainkan soal **duplikat**. Banyak orang memakai tool yang sama, menemukan bug yang sama, lalu melaporkannya bersamaan. Bahkan ketika laporannya benar, triage tetap jadi leher botol.

## Yang paling dirugikan: hunter yang jujur

Di semua kekacauan ini, kelompok yang paling sering terlupakan adalah hunter yang selama ini bekerja dengan benar.

Mereka yang terkena dampaknya:

- **Program tutup atau dijeda.** Target yang dulu bisa diburu sekarang hilang dari daftar.
- **Bounty dipangkas setelah pekerjaannya selesai.** Ada peneliti yang melaporkan dua bug Argo CD lewat IBB, keduanya dapat CVE dan sudah diperbaiki, tapi menunggu pembayaran berbulan-bulan dengan alasan "backlog operasional". Peneliti lain menerima bayaran yang jauh lebih kecil dari perkiraan karena tarif berubah setelah laporannya dikirim.
- **Aturan makin ketat untuk semua orang.** Bugcrowd sekarang bisa menangguhkan akun 30 hari kalau ada 10 laporan invalid berturut-turut yang tampak otomatis, mewajibkan verifikasi identitas setelah 10 laporan invalid, dan mem-ban permanen akun yang melakukan *submission farming*. HackerOne juga mewajibkan verifikasi identitas dan menegaskan peneliti bertanggung jawab penuh atas laporan yang dibuat dengan AI.
- **Kepercayaan terkikis dua arah.** Program mulai curiga pada setiap laporan yang panjang dan rapi. Hunter mulai curiga pada program yang bisa mengubah aturan di tengah jalan.

Satu peneliti yang terkena pemangkasan bounty merangkumnya dengan pahit: AI membuat bug yang *terdengar masuk akal* jadi murah, tapi verifikasi, deduplikasi, dan perbaikan yang terkoordinasi tetap butuh manusia.

## Opini: mata uang hunter sudah berganti

Menurut saya, ini titik balik buat bug bounty. Dulu, nilai seorang hunter diukur dari **kemampuan menemukan**. Sekarang menemukan "sesuatu" sudah murah. Siapa pun dengan akses ke model AI bisa menghasilkan ratusan kandidat temuan.

Yang jadi mahal adalah **bukti**.

Lihat ke mana arah aturan Google: mereka sekarang lebih menghargai laporan yang ringkas dan bisa diverifikasi daripada tulisan panjang yang hanya mendeskripsikan masalah. Laporan yang disertai solusi atau patch diberi insentif lebih besar. Untuk kategori tertentu, langkah reproduksi yang tepat atau patch yang sudah di-merge bahkan jadi syarat.

Artinya, hunter yang akan bertahan bukan yang paling banyak mengirim laporan, melainkan yang:

- **bisa mereproduksi** temuannya di versi terbaru, bukan cuma "menurut analisis";
- **bisa membuktikan dampak** dengan PoC minimal yang jalan, plus kontrol negatif;
- **bisa menjelaskan** bug itu tanpa AI di depannya, kalau maintainer bertanya balik;
- **bisa membantu memperbaiki**, bukan cuma melempar masalah.

Ada satu tes sederhana yang saya pakai: **kalau kamu tidak bisa menjelaskan bug itu dengan kata-katamu sendiri di depan maintainer, jangan kirim.**

## Untuk sesama hunter

Pakai AI, tidak masalah. Saya juga memakainya untuk membaca kode, membuat script, dan merangkum dokumentasi. Tapi:

1. **Verifikasi setiap klaim.** Jalankan. Reproduksi di build terbaru. Kalau AI bilang sebuah fungsi bisa dijangkau dari input user, buktikan jalurnya.
2. **Ringkas.** Laporan yang panjang bukan tanda kualitas. Maintainer lebih suka tiga paragraf dengan PoC yang jalan daripada sepuluh halaman analisis teoretis.
3. **Jujur soal penggunaan AI** kalau program memintanya. Banyak proyek sekarang mewajibkan pengungkapan.
4. **Cek duplikat dan scope** sebelum mengirim. Kalau kamu menemukan bug dengan tool yang populer, kemungkinan besar orang lain juga menemukannya.
5. **Ingat siapa yang menerima.** Di proyek open source, laporanmu dibaca relawan. Waktu mereka bukan sumber daya gratis.

## Untuk pemilik program

- **Minta bukti, bukan narasi.** Wajibkan PoC yang bisa dijalankan dan langkah reproduksi yang konkret.
- **Hargai perbaikan.** Insentif untuk patch atau rekomendasi fix yang teruji menggeser fokus dari kuantitas ke kualitas.
- **Jangan ubah aturan di tengah jalan** untuk laporan yang sudah masuk. Kepercayaan hunter jauh lebih sulit dibangun ulang daripada menyaring spam.
- **Jangan menolak semua laporan AI mentah-mentah.** Beberapa temuan terbaik tahun ini justru datang dari peneliti yang memakai AI dengan benar.

---

AI slop bukan masalah teknologi. Ini masalah insentif yang tidak lagi sejalan dengan usaha. Bug bounty bertahan bertahun-tahun karena ada keseimbangan: hunter berusaha, program membayar hasil yang terbukti. Begitu usaha bisa dipalsukan, satu-satunya yang tidak bisa dipalsukan adalah bukti yang bisa dijalankan.

Jadi kalau ada satu hal yang ingin saya tekankan ke teman-teman hunter: di era ketika laporan bisa dibuat oleh siapa saja, **reputasimu adalah satu-satunya hal yang tidak bisa di-generate**.

Punya pengalaman laporan ditolak karena dikira AI, atau justru menemukan bug bagus dengan bantuan AI? Ceritakan di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- The Register, [Open source maintainers are drowning in junk bug reports written by AI](https://www.theregister.com/2024/12/10/ai_slop_bug_reports/)
- sethmlarson.dev, [Slop security reports for open source](https://sethmlarson.dev/slop-security-reports)
- daniel.haxx.se, [The end of the curl bug-bounty](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- The Register, [Curl shutters bug bounty program to remove incentive for submitting AI slop](https://www.theregister.com/2026/01/21/curl_ends_bug_bounty/)
- Bugcrowd, [Curl, AI slop, and the bug bounty model](https://www.bugcrowd.com/?p=19187)
- BankInfoSecurity, [Google Pauses Open Source Bug Bounty Program Amid AI Slop](https://www.bankinfosecurity.com/google-pauses-open-source-bug-bounty-program-amid-ai-slop-a-33024)
- Bugcrowd, [Policy changes to address AI slop submissions](https://www.bugcrowd.com/blog/bugcrowd-policy-changes-to-address-ai-slop-submissions/)
- Computing, [Bug bounty platforms battle rise in AI-slop reports](https://www.computing.co.uk/news/2026/security/bug-bounty-platforms-battle-ai-slop)
- Privacy Guides, [HackerOne Pauses Internet Bug Bounty](https://www.privacyguides.org/news/2026/04/17/hackerone-pauses-internet-bug-bounty/)
- The Register, [HackerOne takes an axe to its bug bounty rewards](https://www.theregister.com/security/2026/05/21/hackerone-takes-an-axe-to-its-bug-bounty-rewards/5244458)
- BleepingComputer, [Google halts open source bug bounty program amid AI spam surge](https://www.bleepingcomputer.com/news/google/google-halts-open-source-bug-bounty-program-amid-ai-spam-surge/)
- SecurityAffairs, [Google Revamps Bug Bounty Programs in the Age of AI](https://securityaffairs.com/191600/security/google-revamps-bug-bounty-programs-android-rewards-rise-chrome-payouts-drop-in-the-age-of-ai.html)
- Cyberpress, [Google Tightens Open-Source Bug Bounty Rules](https://cyberpress.org/google-tightens-open-source-bug-bounty-rules/)
- The Register, [Curl project, swamped with AI slop, finds not all AI is bad](https://www.theregister.com/2025/10/02/curl_project_swamped_with_ai/)
- LWN, [Open source security in spite of AI](https://lwn.net/Articles/1058266/)
- KuCoin News, [Crypto Bug Bounty Platforms Use AI to Combat AI-Driven Spam](https://www.kucoin.com/news/flash/crypto-bug-bounty-platforms-use-ai-to-combat-ai-driven-spam)
- BankInfoSecurity, [AI reshapes bug bounties, but humans still matter](https://www.bankinfosecurity.com/ai-reshapes-bug-bounties-but-humans-still-matter-a-31855)
