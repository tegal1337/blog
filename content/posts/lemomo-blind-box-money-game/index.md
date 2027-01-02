---
title: "Lemomo: Blind Box, Titip Jual 24 Jam, dan Pola Money Game yang Itu-Itu Saja"
date: 2027-01-02T13:00:00+07:00
lastmod: 2027-01-02T13:30:00+07:00
url: /lemomo-blind-box-money-game/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Security Awareness]
tags: [Money Game, Skema Ponzi, Exit Scam, Blind Box, Penipuan Online, Social Engineering]
description: "Aplikasi Lemomo mendadak tidak bisa diakses dan banyak pengguna merasa ditipu. Apakah ini money game seperti penipuan task-based? Bedah cara kerja blind box titip jual 24 jam, dari mana 'keuntungannya' datang, dan tanda-tanda yang sebenarnya sudah terlihat sejak awal."
cover:
  image: cover.png
  alt: "Kotak misteri berlabel logo Lemomo dengan tanda tanya yang bocor koin dari bawahnya"
  relative: true
---

Beberapa hari terakhir, nama **Lemomo** ramai dibicarakan. Aplikasi yang memasarkan diri sebagai e-commerce blind box ini mendadak tidak bisa diakses sejak 29 Desember 2026, dan sejak itu satu per satu penggunanya mengaku dananya tertahan.

Pertanyaan yang masuk ke saya kurang lebih sama: **ini money game nggak sih? Mirip penipuan task-based yang pernah dibahas di blog?**

Jawaban singkatnya: **polanya sangat mirip, tapi bungkusnya beda.** Di tulisan [Simulated UI and Psychological Baiting dalam Skema Penipuan Berbasis "Task-Based"](/simulated-ui-and-psychological-baiting-in-task-based-online-fraud-schemes/), korban diajak "kerja" membuka link produk lalu diminta deposit. Di Lemomo, korban diajak "belanja" blind box lalu menitipkannya untuk dijual kembali. Mesin di baliknya sama: **saldo di layar terus naik, uang baru terus masuk, sampai suatu hari tombol tarik dana tidak berfungsi lagi.**

Catatan: sampai tulisan ini dibuat, belum ada putusan resmi yang menyatakan Lemomo penipuan. Yang ada adalah pengakuan korban, liputan media, dan pola yang bisa kita bedah bersama. Jadi istilah yang tepat masih **diduga**.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>Lemomo menjual blind box mulai Rp99 ribu sampai Rp24 juta, dengan fitur <b>titip jual</b>: kotak dijual ulang oleh platform dalam 24 jam, dan penjual dijanjikan untung kecil.</li>
<li>Kalau ada jaminan "pasti laku, minimal balik modal, plus untung" setiap hari, pertanyaannya cuma satu: <b>uangnya dari mana?</b></li>
<li>Tanda-tandanya mirip semua skema Ponzi yang pernah runtuh: penarikan melambat, grup dikunci, lalu "maintenance" tanpa kepastian.</li>
<li>Bedanya dengan task scam: Lemomo tampil sebagai aplikasi resmi di app store dan disebarkan lewat leader, seminar, dan bonus undang teman. Itu ciri money game.</li>
</ul>
</div>

## Cara kerjanya, menurut pengguna

Dari liputan media dan halaman aplikasinya sendiri, alurnya kira-kira begini:

<div class="chain">
  <div class="ch"><b>Beli blind box</b><span>Harganya bervariasi, dari Rp99 ribu sampai Rp24 juta per kotak. Isinya produk acak: mainan, skincare, gadget, kebutuhan sehari-hari.</span></div>
  <div class="ch"><b>Pilih "kirim" atau "titip jual"</b><span>Hampir tidak ada yang memilih kirim. Pengguna memilih titip jual (konsinyasi), supaya platform yang menjual ulang isinya.</span></div>
  <div class="ch"><b>Tunggu 24 jam</b><span>Platform menjanjikan kotak laku dalam 24 jam, dengan harga minimal sama dengan harga beli.</span></div>
  <div class="ch"><b>Saldo bertambah</b><span>Modal kembali ke saldo, ditambah selisih kecil. Salah satu korban menyebut margin 0,5 sampai 0,8 persen per transaksi.</span></div>
  <div class="ch"><b>Ulangi dengan kotak yang lebih mahal</b><span>Banyak pengguna tidak menarik keuntungannya, tapi membelikannya kotak lagi, sampai nilainya puluhan bahkan ratusan juta.</span></div>
</div>

Di atas itu masih ada bonus undang teman yang dipromosikan "hingga jutaan rupiah", dan jaringan **leader** atau mentor yang merekrut lewat seminar dan grup WhatsApp. Narasi yang dipakai: ini marketplace yang sedang "bakar uang" untuk promosi, jadi penggunanya kebagian untung.

Promosinya pun terang-terangan. Sebuah artikel promosi di media daring saat aplikasi ini rilis menjual Lemomo dengan klaim semua blind box bisa dititip jual dan dijamin laku dalam 24 jam, lengkap dengan kalimat "modal kembali, risiko nol".

## Uangnya dari mana?

Ini bagian paling penting, dan jawabannya bisa dipikirkan tanpa perlu akses ke server mereka.

Kalau setiap kotak **dijamin laku dalam 24 jam** dengan harga **minimal sama dengan harga beli**, hanya ada dua kemungkinan siapa yang membelinya:

<div class="diagram">
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dua kemungkinan sumber uang titip jual: pengguna baru atau subsidi platform, keduanya bergantung pada uang masuk baru">
  <defs>
    <marker id="lm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2dd4bf"/></marker>
    <marker id="lm2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f87171"/></marker>
  </defs>
  <rect class="d-box" x="275" y="20" width="210" height="64" rx="6"/>
  <text class="d-t" x="380" y="48" text-anchor="middle">kotak dititip jual</text>
  <text class="d-s" x="380" y="68" text-anchor="middle">"dijamin laku 24 jam"</text>
  <rect class="d-box" x="40" y="130" width="250" height="70" rx="6"/>
  <text class="d-t" x="165" y="158" text-anchor="middle">dibeli pengguna lain</text>
  <text class="d-s" x="165" y="180" text-anchor="middle">yang juga akan menitip jual</text>
  <rect class="d-box" x="470" y="130" width="250" height="70" rx="6"/>
  <text class="d-t" x="595" y="158" text-anchor="middle">dibeli platform</text>
  <text class="d-s" x="595" y="180" text-anchor="middle">"subsidi", "bakar uang"</text>
  <rect class="d-alert" x="230" y="230" width="300" height="54" rx="6"/>
  <text class="d-t" x="380" y="262" text-anchor="middle" style="fill:#f87171">butuh uang masuk baru terus-menerus</text>
  <path class="d-a" d="M330 84 L200 126" marker-end="url(#lm1)"/>
  <path class="d-a" d="M430 84 L560 126" marker-end="url(#lm1)"/>
  <path class="d-a3" d="M165 200 L300 228" marker-end="url(#lm2)"/>
  <path class="d-a3" d="M595 200 L460 228" marker-end="url(#lm2)"/>
</svg>
<p class="diagram-cap">Dua jalan, satu ujung. Tidak ada jalan yang membuat barangnya benar-benar laku ke pembeli akhir setiap hari.</p>
</div>

**Kemungkinan pertama**, kotak dibeli pengguna lain. Tapi pengguna lain itu juga membeli untuk dititip jual lagi, bukan untuk dipakai. Artinya "keuntungan" pengguna lama dibayar dari uang pengguna yang masuk belakangan. Itu definisi skema Ponzi.

**Kemungkinan kedua**, platform yang membeli kembali atas nama "subsidi". Subsidi bisa jalan selama ada uang segar dari deposit baru. Begitu pertumbuhan pengguna melambat, subsidinya berhenti.

Tidak ada pasar nyata yang menyerap ribuan blind box setiap hari dengan harga di atas modal, lalu menjualnya lagi besoknya ke orang yang sama. Barangnya hanya pelengkap cerita. Yang sebenarnya berputar adalah uang.

Margin yang kecil justru membuatnya terlihat masuk akal. Janji 0,5 persen per hari terdengar wajar, jauh dari iming-iming "untung 20 persen" ala task scam. Tapi kalau diputar setiap hari, angkanya jauh melampaui imbal hasil usaha nyata mana pun. Dan karena pengguna terus memutar ulang saldonya, uang yang benar-benar keluar dari sistem sangat sedikit. Sistem seperti ini bisa bertahan lama justru karena penggunanya jarang menarik dana.

## Task scam vs Lemomo vs e-commerce asli

| | Task scam | Lemomo (diduga) | E-commerce asli |
|---|---|---|---|
| Bungkus | "Kerja paruh waktu", buka link produk | "Belanja" blind box, titip jual | Jual beli barang |
| Cara masuk | Chat WhatsApp dari orang asing | Aplikasi di app store, seminar, leader, grup WhatsApp | Aplikasi atau situs |
| Saldo | Dashboard palsu, angka dikendalikan pelaku | Saldo di aplikasi, awalnya benar-benar bisa ditarik | Uang hasil penjualan ke pembeli nyata |
| Sumber "untung" | Deposit korban sendiri | Uang pengguna baru dan "subsidi" | Margin dari pembeli akhir |
| Perekrutan | Satu per satu oleh "admin" | Berjenjang: leader, bonus undang teman | Tidak ada |
| Akhir cerita | Akun dikunci saat korban berhenti setor | Aplikasi "maintenance", lalu hilang | Tetap beroperasi |

Perbedaan terbesarnya ada di baris **perekrutan**. Task scam menipu satu per satu. Lemomo, seperti money game pada umumnya, memakai penggunanya sendiri sebagai tenaga pemasar. Leader yang merekrut sering kali juga percaya pada sistemnya, dan ikut rugi. Itulah kenapa skema seperti ini bisa menjangkau ratusan orang di satu daerah dalam waktu singkat.

Satu hal lagi yang membuatnya lebih meyakinkan daripada task scam: aplikasinya sempat ada di App Store dan Google Play, punya badan usaha, punya kantor, iklan, dan acara offline. Perlu diingat, **terdaftar di app store dan punya PT tidak sama dengan model bisnisnya sah.** App store memeriksa aplikasinya, bukan asal uang di dalamnya.

## Tanda-tanda yang muncul sebelum runtuh

Dari cerita para pengguna, urutannya kurang lebih seperti ini:

<div class="chain">
  <div class="ch"><b>Penarikan melambat</b><span>Sekitar seminggu sebelum tutup, penarikan dana yang biasanya cepat mulai butuh sekitar 24 jam.</span></div>
  <div class="ch"><b>Penarikan ditutup dengan alasan libur</b><span>Pengguna melaporkan tidak bisa menarik dana menjelang akhir Desember. Pengelola beralasan libur Natal.</span></div>
  <div class="ch"><b>Grup dikunci, nomor diganti</b><span>Admin mengunci grup WhatsApp sehingga anggota tidak bisa berkomentar. Yang bertanya soal dana diblokir.</span></div>
  <div class="ch"><b>"Maintenance"</b><span>29 Desember 2026, admin mengumumkan maintenance tanpa penyebab, tanpa jadwal, dan tanpa penjelasan soal saldo pengguna.</span></div>
  <div class="ch"><b>Aplikasi hilang</b><span>Aplikasi dan situs tidak bisa diakses, aplikasinya tidak lagi muncul di app store, dan kantor cabang dilaporkan tutup.</span></div>
</div>

Pola ini bukan hal baru. Hampir setiap money game berakhir dengan urutan yang sama, hanya nama aplikasinya yang berganti.

Di dunia penipuan online, fase ini punya nama: **exit scam**. Pengelola menutup platform secara tiba-tiba setelah dana yang terkumpul cukup besar, lalu menghilang bersama uang pengguna. Biasanya didahului alasan teknis yang terdengar wajar, seperti "maintenance", "libur", atau "upgrade sistem", supaya pengguna tidak buru-buru menarik dana di saat yang sama. Dilihat dari urutan kejadiannya, Lemomo diduga sedang berada di fase ini, sama seperti aplikasi-aplikasi serupa sebelumnya. Statusnya baru bisa dipastikan kalau pengelola muncul dan mengembalikan dana, atau proses hukumnya berjalan.

Skala kerugiannya juga mulai terlihat. Di Sukabumi, data sementara dari para pengguna mencatat 82 orang dengan kerugian sekitar Rp2,5 miliar. Di Cianjur, para korban memperkirakan 400 sampai 500 orang terdampak dengan total sekitar Rp5 miliar. Angka ini masih berdasarkan pendataan korban sendiri, dan kemungkinan masih bertambah.

## Kenapa banyak yang tetap masuk?

Kalau dibaca ulang, skema ini memakai kail psikologis yang sama dengan yang saya bahas di [Beda Generasi, Beda Umpan](/beda-generasi-beda-umpan-penipuan/):

- **Bukti sosial.** Teman, tetangga, dan leader terlihat benar-benar mendapat uang, karena di fase awal memang dibayar.
- **Otoritas.** Seminar, kantor fisik, iklan, dan aplikasi di app store memberi kesan resmi.
- **Need and greed.** Dipasarkan sebagai tambahan penghasilan untuk ibu rumah tangga dan pekerja, dengan risiko yang diklaim nol.
- **Sunk cost.** Saldo yang terus diputar membuat orang enggan berhenti. Menarik dana terasa seperti "rugi kesempatan".
- **Gamifikasi.** Membuka kotak misteri memberi sensasi yang mirip judi, dan sensasi itu bikin ketagihan.

Kail-kail psikologis seperti ini saya bahas lebih panjang di buku saya, [*Hack The Human*](https://www.google.co.id/books/edition/Hack_The_Human/yi0OEgAAQBAJ).

## Kalau kamu atau keluargamu terlanjur ikut

1. **Kumpulkan bukti sekarang**, selagi masih bisa: screenshot saldo dan riwayat transaksi, bukti transfer, chat dengan leader atau admin, dan materi promosi yang pernah dikirim.
2. **Koordinasi dengan sesama korban.** Laporan yang terkumpul dan terdata jauh lebih kuat daripada laporan perorangan.
3. **Waspadai "jasa pemulihan dana".** Setelah skema besar runtuh, hampir selalu muncul pihak yang mengaku bisa mengembalikan uang korban asal bayar di depan. Itu penipuan lapis kedua.
4. **Jangan ikut skema pengganti.** Biasanya tidak lama kemudian muncul aplikasi baru dengan konsep serupa, kadang dibawa oleh leader yang sama, dengan janji "yang ini beda".

Dan untuk ke depan, satu pertanyaan sederhana sudah cukup untuk menyaring sebagian besar skema seperti ini: **kalau untungnya dijamin, siapa yang menanggung risikonya, dan dari mana uangnya?** Kalau jawabannya tidak jelas, anggap saja jawabannya adalah uang orang lain.

## Penutup

Lemomo bukan yang pertama, dan hampir pasti bukan yang terakhir. Bungkusnya berganti dari arisan online, robot trading, aplikasi nonton iklan, sampai blind box. Mesinnya tetap sama: uang orang yang masuk belakangan dipakai membayar orang yang masuk duluan, sampai aliran orang barunya berhenti.

Semoga bermanfaat. Stay curious, stay safe.

**Referensi:**

- [IDN Times Jabar: Investasi Blind Box, Puluhan Warga Sukabumi Rugi Rp2,5 M](https://jabar.idntimes.com/news/jawa-barat/puluhan-warga-sukabumi-tertipu-investasi-blind-box-rugi-rp2-5-miliar-00-6snxf-9m2s7s)
- [TIMES Indonesia: 400 Warga Cianjur Diduga Jadi Korban Investasi Lemomo](https://timesindonesia.co.id/hukum-kriminal/625364/400-warga-cianjur-diduga-jadi-korban-investasi-lemomo-kerugian-capai-rp5-miliar)
- [Javasatu: Puluhan Warga Sukabumi Ngaku Rugi Rp 2,5 Miliar Gegara Aplikasi Lemomo](https://javasatu.com/berita/puluhan-warga-sukabumi-ngaku-rugi-rp-25-miliar-gegara-aplikasi-lemomo/)
- [VOI: 82 Warga Sukabumi Rugi Rp2,5 Miliar Akibat Skema Blind Box Aplikasi Lemomo](https://voi.id/berita/608306/82-warga-sukabumi-rugi-rp2-5-miliar-akibat-skema-blind-box-aplikasi-lemomo-kantor-tutup-dan-aplikasi-mati-total)
- [Sukabumi Headline: Mengenal aplikasi Lemomo](https://sukabumiheadline.com/mengenal-aplikasi-lemomo-yang-dituding-rugikan-warga-sukabumi-rp35-miliar/)
- [JagaKawal: Lemomo, legal atau penipuan?](https://www.jagakawal.id/platform/lemomo/)
- [SINDOnews Tekno: Aplikasi Lemomo Rilis! Fitur Titip Jual 24 Jam](https://tekno.sindonews.com/read/1659375/207/aplikasi-lemomo-rilis-fitur-titip-jual-24-jam-bikin-semua-orang-berani-coba-blind-box-1766495566)
- [Danang Avan Maulana, Hack The Human (Elex Media Komputindo)](https://www.google.co.id/books/edition/Hack_The_Human/yi0OEgAAQBAJ)
