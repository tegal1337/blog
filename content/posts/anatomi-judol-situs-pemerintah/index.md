---
title: "Anatomi Judol di Situs Pemerintah: Cloaking, Parasite SEO, dan Cara Memburunya"
date: 2026-12-10T17:30:00+07:00
url: /anatomi-judol-situs-pemerintah/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Security Awareness]
tags: [Judi Online, Black Hat SEO, Cloaking, Web Defacement, Incident Response, Threat Hunting]
description: "Writeup teknis TegalSec soal judi online yang menumpang di situs pemerintah dan kampus: anatomi infeksinya, cara kerja cloaking, cara hunting di server sendiri, sampai pasar akses yang menghidupinya."
cover:
  image: cover.png
  alt: "Anatomi judol di situs pemerintah: cloaking, parasite SEO, dan cara memburunya"
  relative: true
---

Ketik `slot gacor` di Google, dan yang muncul bukan cuma situs judi. Yang muncul juga jurnal kampus, situs dinas, dan portal instansi. Domainnya asli, berakhiran `.go.id` dan `.ac.id`, sementara pengelolanya sering yakin situsnya bersih.

Topik ini pernah kami bahas di sesi **Cyber Security vs Judi Online** (April 2025), dan sejak itu kami terus mengamatinya. Tulisan ini merangkum yang kami pelajari dari sisi teknis: bagaimana judol menumpang, kenapa admin tidak sadar, cara memburunya di server sendiri, dan kenapa membersihkannya sekali saja hampir tidak pernah cukup.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>Kebanyakan kasus bukan deface. Halaman asli tetap ada, dan judinya <b>menumpang</b>: lewat link tersembunyi, halaman/subdomain tambahan, cloaking, atau redirect.</li>
<li>Cloaking membuat server menjawab berbeda untuk Googlebot, pengunjung dari Google, dan admin. Karena itu "sudah saya buka, aman" bukan pemeriksaan.</li>
<li>Akses ke situs .go.id/.ac.id diperjualbelikan. Pelakunya sendiri <b>menambal celah</b> setelah masuk supaya tidak direbut orang lain, jadi scanner kerentanan bisa melaporkan bersih padahal backdoor-nya masih ada.</li>
<li>Hapus halamannya saja = ditanam ulang. Cari <b>pintu masuk</b> dan <b>pintu belakangnya</b>.</li>
</ul>
</div>

## Kenapa go.id dan ac.id?

Alasannya **reputasi**. Mesin pencari memberi bobot tinggi ke domain yang tua, banyak dirujuk, dan dimiliki lembaga. Halaman yang menumpang di domain seperti itu naik ke halaman satu jauh lebih cepat daripada situs judi baru yang dibangun dari nol.

Praktik ini disebut *parasite SEO*. Google sejak 2024 punya kebijakan khusus untuk menindaknya (*site reputation abuse*). Tapi selama halaman parasitnya masih bisa ditanam, insentifnya tetap ada.

Dalam sebuah pengukuran tahun 2025, domain `.ac.id` paling sering kena, disusul `.go.id`. Situs kampus punya kombinasi yang ideal bagi penyerang: reputasinya tinggi, aplikasinya banyak (e-journal, repositori, SIAKAD, situs prodi), dan banyak yang dikelola seadanya.

## Anatomi infeksi

Dari kasus yang kami lihat dan laporan publik, alurnya hampir selalu sama:

<div class="chain">
  <div class="ch"><b>1 · Initial access</b><span>CMS/plugin usang, kredensial admin lemah atau bocor, fitur unggah yang tidak memvalidasi file (contoh klasik: unggah naskah di e-journal), atau subdomain lama yang terlupakan.</span></div>
  <div class="ch"><b>2 · Persistence</b><span>Webshell/backdoor diselipkan di antara file asli, akun admin tambahan dibuat, file core atau .htaccess dimodifikasi, kadang ditambah cron untuk menanam ulang.</span></div>
  <div class="ch"><b>3 · Payload SEO</b><span>Link tersembunyi, halaman atau subdomain doorway, cloaking berdasarkan user-agent/referer/IP, redirect lewat pemendek tautan.</span></div>
  <div class="ch"><b>4 · Monetisasi</b><span>Ranking dijual sebagai "backlink .go.id/.ac.id", pengunjung diarahkan ke landing page judi, aksesnya dijual ulang.</span></div>
</div>

Dua hal penting dari alur ini. Pertama, yang sering dibersihkan admin hanya **tahap 3**. Kedua, tahap 1 dan 2 jarang disentuh, dan karena itu infeksinya kembali.

## Empat cara menumpang

**1. Link dan teks tersembunyi.** Blok berisi puluhan tautan judi disisipkan ke template, lalu disembunyikan dengan CSS (`display:none`, posisi di luar layar, ukuran font nol, warna sama dengan latar). Pengunjung tidak melihat apa-apa, crawler membaca semuanya. Dalam pengukuran yang sama, lebih dari separuh halaman yang disusupi memakai teknik ini.

**2. Halaman atau subdomain doorway.** Folder baru atau subdomain dibuat berisi ratusan halaman judi yang dihasilkan otomatis. Pola ini biasanya ketahuan dari path yang tidak dikenal di hasil `site:` atau di Search Console.

**3. Cloaking.** Server memutuskan isi halaman berdasarkan siapa yang meminta:

<div class="cloak3">
  <div class="c3-url"><span>https://jurnal.univ-█████.ac.id/</span></div>
  <div class="c3-grid">
    <div class="c3">
      <div class="c3-h">GOOGLEBOT</div>
      <div class="c3-body c3-spam"><i></i><i></i><i></i><i></i><i></i><i></i><b>SLOT ████ GACOR</b><i></i><i></i><i></i></div>
      <p>User-agent atau IP crawler → disajikan halaman penuh kata kunci judi, lalu diindeks.</p>
    </div>
    <div class="c3">
      <div class="c3-h">PENGUNJUNG DARI GOOGLE</div>
      <div class="c3-body c3-redir"><span>↪</span><b>situs judi ████</b></div>
      <p>Referer dari mesin pencari → redirect ke landing page judi.</p>
    </div>
    <div class="c3">
      <div class="c3-h">ADMIN / AKSES LANGSUNG</div>
      <div class="c3-body c3-clean"><b>Jurnal Ilmiah</b><i></i><i></i><i></i><i></i></div>
      <p>Tanpa referer, dari IP kantor → halaman normal.</p>
    </div>
  </div>
  <p class="c3-cap">// satu URL, tiga respons berbeda</p>
</div>

Logikanya sederhana: cek `User-Agent`, `Referer`, kadang reverse-DNS IP pengunjung, lalu pilih respons. Logika ini biasanya disuntikkan di awal `index.php`, di file konfigurasi, atau di aturan rewrite `.htaccess`.

**4. Redirect.** Versi paling kasar: semua klik dari hasil pencarian dilempar ke situs judi, sering lewat pemendek tautan supaya tujuan akhirnya bisa diganti kapan saja.

## Hunting di situs sendiri

Semua langkah di bawah ini untuk **situs yang kamu kelola sendiri**.

### 1. Lihat situsmu seperti Googlebot

Bandingkan respons untuk tiga "pengunjung" berbeda:

```bash
URL="https://situsmu.ac.id/"
UA_BOT="Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
UA_WEB="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"

curl -sL -A "$UA_BOT" "$URL" -o as-googlebot.html
curl -sL -A "$UA_WEB" "$URL" -o as-browser.html

# berapa kali kata kunci judi muncul di masing-masing versi
grep -ciE 'slot|gacor|togel|maxwin|scatter' as-googlebot.html as-browser.html

# pengunjung yang datang dari Google: diarahkan ke mana?
curl -sI -A "$UA_WEB" -e "https://www.google.com/" "$URL" | grep -iE '^(HTTP|location)'
```

Kalau versi Googlebot penuh kata kunci sementara versi browser bersih, atau kalau referer Google menghasilkan `302` ke domain asing, berarti situsmu kena cloaking.

Ada satu catatan penting. Cloaking yang lebih rapi memverifikasi IP Googlebot asli, bukan cuma user-agent-nya, sehingga trik `curl -A` di atas tidak akan memicunya. Untuk kasus itu, pakai **URL Inspection → Test Live URL** di Google Search Console. Fitur itu benar-benar mengambil halaman dari infrastruktur Google, jadi yang kamu lihat adalah versi yang dilihat Googlebot.

### 2. Cari blok tersembunyi di HTML

```bash
# blok yang disembunyikan + kata kunci judi di sekitarnya
grep -oiE '<(div|p|span)[^>]+(display:\s*none|left:\s*-[0-9]{3,}|font-size:\s*0)[^>]*>.{0,300}' as-googlebot.html \
  | grep -iE 'slot|gacor|togel|casino'
```

### 3. Periksa dari dalam server

Pemeriksaan dari luar hanya memperlihatkan gejalanya. Pintunya ada di server:

```bash
WEB=/var/www   # sesuaikan dengan document root

# file PHP yang berubah 30 hari terakhir (bandingkan dengan jadwal update resmi)
find "$WEB" -type f -name '*.php' -mtime -30 -printf '%TY-%Tm-%Td %TH:%TM  %p\n' | sort -r | head -50

# file PHP di folder upload (seharusnya tidak ada)
find "$WEB" -path '*upload*' -type f \( -name '*.php*' -o -name '*.phtml' -o -name '*.phar' \)

# logika cloaking: kode yang memeriksa user-agent / referer untuk crawler
grep -rniE --include='*.php' 'HTTP_USER_AGENT|HTTP_REFERER' "$WEB" | grep -iE 'google|bot|crawl'

# aturan rewrite berbasis user-agent / referer
find "$WEB" -name '.htaccess' -exec grep -HniE 'RewriteCond.*(HTTP_USER_AGENT|HTTP_REFERER)' {} \;

# kata kunci judi di file mana pun
grep -rliE 'slot gacor|togel|maxwin|situs judi' "$WEB" | head

# pola obfuscation yang umum di webshell
grep -rlE --include='*.php' '(eval|assert)\s*\(\s*(base64_decode|gzinflate|str_rot13)' "$WEB" | head
```

Cek juga hal-hal di luar file:
- **akun admin di CMS** yang tidak dikenal, dan tanggal pembuatannya;
- **crontab** milik user web server (`crontab -l -u www-data`);
- **access log** di sekitar waktu file mencurigakan dibuat, untuk menemukan request `POST` ke endpoint upload atau file yang tidak seharusnya dieksekusi.

### 4. Lihat dari mesin pencari

Cari `site:situsmu.ac.id slot` atau `site:situsmu.ac.id gacor`, lalu buka laporan **Pages** dan **Security issues** di Search Console. URL yang tidak pernah kamu buat adalah petunjuk letak folder atau subdomain doorway-nya.

## Bersihkan sampai ke pintunya

Pengukuran yang sama mencatat satu halaman yang dibersihkan lalu ditanam ulang **112 kali** dalam sebulan pemantauan:

<div class="cycle" aria-hidden="true"><svg viewBox="0 0 600 70" preserveAspectRatio="none"><polyline fill="none" stroke="currentColor" stroke-width="1" points="0.0,62 2.4,8 2.9,8 5.4,62 7.8,8 8.3,8 10.7,62 13.1,8 13.7,8 16.1,62 18.5,8 19.0,8 21.4,62 23.8,8 24.4,8 26.8,62 29.2,8 29.7,8 32.1,62 34.6,8 35.1,8 37.5,62 39.9,8 40.4,8 42.9,62 45.3,8 45.8,8 48.2,62 50.6,8 51.2,8 53.6,62 56.0,8 56.5,8 58.9,62 61.3,8 61.9,8 64.3,62 66.7,8 67.2,8 69.6,62 72.1,8 72.6,8 75.0,62 77.4,8 77.9,8 80.4,62 82.8,8 83.3,8 85.7,62 88.1,8 88.7,8 91.1,62 93.5,8 94.0,8 96.4,62 98.8,8 99.4,8 101.8,62 104.2,8 104.7,8 107.1,62 109.6,8 110.1,8 112.5,62 114.9,8 115.4,8 117.9,62 120.3,8 120.8,8 123.2,62 125.6,8 126.2,8 128.6,62 131.0,8 131.5,8 133.9,62 136.3,8 136.9,8 139.3,62 141.7,8 142.2,8 144.6,62 147.1,8 147.6,8 150.0,62 152.4,8 152.9,8 155.4,62 157.8,8 158.3,8 160.7,62 163.1,8 163.7,8 166.1,62 168.5,8 169.0,8 171.4,62 173.8,8 174.4,8 176.8,62 179.2,8 179.7,8 182.1,62 184.6,8 185.1,8 187.5,62 189.9,8 190.4,8 192.9,62 195.3,8 195.8,8 198.2,62 200.6,8 201.2,8 203.6,62 206.0,8 206.5,8 208.9,62 211.3,8 211.9,8 214.3,62 216.7,8 217.2,8 219.6,62 222.1,8 222.6,8 225.0,62 227.4,8 227.9,8 230.4,62 232.8,8 233.3,8 235.7,62 238.1,8 238.7,8 241.1,62 243.5,8 244.0,8 246.4,62 248.8,8 249.4,8 251.8,62 254.2,8 254.7,8 257.1,62 259.6,8 260.1,8 262.5,62 264.9,8 265.4,8 267.9,62 270.3,8 270.8,8 273.2,62 275.6,8 276.2,8 278.6,62 281.0,8 281.5,8 283.9,62 286.3,8 286.9,8 289.3,62 291.7,8 292.2,8 294.6,62 297.1,8 297.6,8 300.0,62 302.4,8 302.9,8 305.4,62 307.8,8 308.3,8 310.7,62 313.1,8 313.7,8 316.1,62 318.5,8 319.0,8 321.4,62 323.8,8 324.4,8 326.8,62 329.2,8 329.7,8 332.1,62 334.6,8 335.1,8 337.5,62 339.9,8 340.4,8 342.9,62 345.3,8 345.8,8 348.2,62 350.6,8 351.2,8 353.6,62 356.0,8 356.5,8 358.9,62 361.3,8 361.9,8 364.3,62 366.7,8 367.2,8 369.6,62 372.1,8 372.6,8 375.0,62 377.4,8 377.9,8 380.4,62 382.8,8 383.3,8 385.7,62 388.1,8 388.7,8 391.1,62 393.5,8 394.0,8 396.4,62 398.8,8 399.4,8 401.8,62 404.2,8 404.7,8 407.1,62 409.6,8 410.1,8 412.5,62 414.9,8 415.4,8 417.9,62 420.3,8 420.8,8 423.2,62 425.6,8 426.2,8 428.6,62 431.0,8 431.5,8 433.9,62 436.3,8 436.9,8 439.3,62 441.7,8 442.2,8 444.6,62 447.1,8 447.6,8 450.0,62 452.4,8 452.9,8 455.4,62 457.8,8 458.3,8 460.7,62 463.1,8 463.7,8 466.1,62 468.5,8 469.0,8 471.4,62 473.8,8 474.4,8 476.8,62 479.2,8 479.7,8 482.1,62 484.6,8 485.1,8 487.5,62 489.9,8 490.4,8 492.9,62 495.3,8 495.8,8 498.2,62 500.6,8 501.2,8 503.6,62 506.0,8 506.5,8 508.9,62 511.3,8 511.9,8 514.3,62 516.7,8 517.2,8 519.6,62 522.1,8 522.6,8 525.0,62 527.4,8 527.9,8 530.4,62 532.8,8 533.3,8 535.7,62 538.1,8 538.7,8 541.1,62 543.5,8 544.0,8 546.4,62 548.8,8 549.4,8 551.8,62 554.2,8 554.7,8 557.1,62 559.6,8 560.1,8 562.5,62 564.9,8 565.4,8 567.9,62 570.3,8 570.8,8 573.2,62 575.6,8 576.2,8 578.6,62 581.0,8 581.5,8 583.9,62 586.3,8 586.9,8 589.3,62 591.7,8 592.2,8 594.6,62 597.1,8 597.6,8 600,62"/></svg><span>satu halaman · 112 siklus bersih → tanam ulang</span></div>

Itu yang terjadi kalau yang dibersihkan cuma tahap 3. Urutan yang kami sarankan:

1. **Amankan bukti dulu.** Salin file mencurigakan, `.htaccess`, dan log *sebelum* dihapus. Tanpa itu, pintu masuknya sulit dilacak.
2. **Temukan initial access.** Cocokkan waktu dibuatnya file backdoor dengan access log. Biasanya ketemu satu request ke fitur upload, plugin tertentu, atau login admin dari IP asing.
3. **Cabut semua persistence.** Hapus webshell, akun admin liar, cron, dan aturan rewrite. Bandingkan file core dengan rilis resmi CMS-nya, dan kalau perlu, deploy ulang dari sumber bersih.
4. **Tutup celahnya.** Update CMS dan plugin, batasi tipe file di fitur upload, dan matikan eksekusi PHP di folder upload.
5. **Rotasi semua kredensial**: admin CMS, database, FTP/SSH, panel hosting. Aktifkan 2FA.
6. **Minta Google mengindeks ulang** lewat Search Console, lalu **cek lagi setelah seminggu.** Kalau muncul lagi, berarti masih ada pintu yang terlewat.

## Pasar di baliknya

Untuk memahami kenapa serangannya tidak berhenti, kami juga mengamati sisi pelakunya. Kami memantau sebuah komunitas Telegram berbahasa Indonesia berisi sekitar 350 anggota, yang membicarakan akses ke situs .go.id setidaknya sejak 2023. Detail berikut adalah **klaim di dalam komunitas itu**. Nama, tautan, dan target sengaja kami sensor.

<div class="recon">
  <div class="recon-bar"><i></i><i></i><i></i><span>bounty board · rekonstruksi, data disensor</span></div>
  <div class="recon-scroll">
  <table>
    <thead><tr><th>Domain</th><th>Harga</th><th>Status</th><th>Tim</th></tr></thead>
    <tbody>
      <tr><td>████.go.th</td><td>Rp4.000.000</td><td><span class="st st-off">Tidak dibountykan lagi</span></td><td></td></tr>
      <tr class="hit"><td>████.go.th</td><td>Rp4.000.000</td><td><span class="st st-on">Jebol</span></td><td>Internal Team</td></tr>
      <tr><td>███.████.ac.th</td><td>Rp200.000</td><td><span class="st">terbuka</span></td><td></td></tr>
      <tr class="hit"><td>████.ac.in</td><td>Rp5.000.000</td><td><span class="st st-on">Jebol</span></td><td>████</td></tr>
    </tbody>
  </table>
  </div>
  <p class="recon-foot">Syarat klaim: bukti · akses "bersih" (belum dikuasai orang lain) · <b>celah ditambal</b></p>
</div>

Beberapa hal yang menurut kami paling relevan untuk defender:

- **Akses adalah komoditas.** Akses ke situs .go.id ditawar mulai sekitar Rp100–500 ribu. Ada juga "event bounty" dengan daftar ribuan target kampus dan pemerintah **Thailand** dan **India**, dihargai Rp200 ribu per subdomain sampai Rp4–5 juta per domain utama, lengkap dengan papan peringkat dan formulir setor bukti. Semuanya dibayar dalam rupiah, artinya pelaku dari sini juga mengekspor jasanya.
- **Pelaku wajib menambal celahnya sendiri.** Salah satu syarat klaim hadiah adalah menambal celah yang dipakai masuk, supaya aksesnya tidak direbut tim lain. Implikasinya untuk admin: hasil scan kerentanan yang bersih **bukan** bukti situsmu tidak dikuasai orang. Yang harus dicari adalah backdoor yang mereka tinggalkan, bukan cuma celah yang terbuka.
- **Mereka melakukan QA.** Pengelola komunitas itu rutin mengecek apakah domain mereka sudah masuk daftar blokir, dan anggotanya menganggap situs pemerintah lambat bereaksi terhadap insiden. Persepsi itu yang perlu dipatahkan.

## Checklist untuk pengelola situs

- [ ] Bandingkan respons situsmu sebagai Googlebot dan sebagai browser, minimal sebulan sekali
- [ ] Pantau Search Console: URL asing, Security issues, lonjakan halaman terindeks
- [ ] Matikan eksekusi PHP di folder upload, dan validasi tipe file di semua fitur unggah
- [ ] Update CMS dan plugin, hapus plugin dan tema yang tidak dipakai
- [ ] Inventarisasi subdomain, dan matikan yang sudah tidak dipakai
- [ ] 2FA untuk semua akun admin, dan hapus akun lama
- [ ] Sediakan kontak keamanan (`/.well-known/security.txt`) supaya orang bisa melapor
- [ ] Kalau terinfeksi: amankan bukti → cari pintu masuk → cabut persistence → tutup celah → rotasi kredensial → cek ulang

Kalau kamu pengelola situs kampus atau instansi dan butuh second opinion soal temuan di servermu, atau ingin membahas pola yang kamu lihat, mampir ke [Discord TegalSec](https://discord.gg/cyKWK59aUC).

---

**Referensi**

- Zagi, Digdo, Shalannanda, [Just Dork and Crawl: Measuring Illegal Online Gambling Defacement in Indonesian Websites](https://arxiv.org/html/2508.19368v1), 2025
- BSSN, [Langkah-langkah Penanggulangan Insiden Web Defacement: Judi Online](https://www.bssn.go.id/langkah-langkah-penanggulangan-insiden-web-defacement-judi-online/)
- Google Search Central, [Updating our site reputation abuse policy](https://developers.google.com/search/blog/2024/11/site-reputation-abuse?hl=en) (Nov 2024)
- Google Search Central, [Verifying Googlebot and other Google crawlers](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot)
- UMKO ICT, [Membongkar Cloaking: Saat Google Melihat Hal Berbeda dari Anda](https://ict.umko.ac.id/cloaking-pengalihan-tersembunyi-situs-kampus/)
- CloudSEK, [The Faux SEO Spiderweb: Black-hat SEO in the Indian Internet Space](https://www.cloudsek.com/blog/the-faux-seo-spiderweb-exploring-how-black-hat-seo-has-riddled-the-indian-internet-space)
