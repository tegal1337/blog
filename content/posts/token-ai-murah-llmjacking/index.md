---
title: "Token AI Murah: Dari Mana Asalnya, dan Siapa yang Bayar Tagihannya?"
date: 2027-01-02T05:00:00+07:00
lastmod: 2027-01-02T14:00:00+07:00
url: /token-ai-murah-llmjacking/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec]
tags: [LLMjacking, AI Security, API Key, Secret Leak, Underground, Cloud Security]
description: "Token dan API AI dijual jauh di bawah harga resmi. Sebagian dari gateway yang sah, sebagian dari kredit trial yang ditimbun, dan sebagian lagi dari API key curian yang tagihannya dibayar korban. Bedah rantai LLMjacking dan cara melindungi key kamu."
cover:
  image: cover.png
  alt: "Kunci API dengan label harga diskon di latar gelap"
  relative: true
---

Belakangan ini makin banyak yang jual token AI murah. Top-up mulai seribu rupiah lewat QRIS, tanpa kartu kredit, katanya bisa dipakai untuk model-model frontier dengan harga jauh di bawah tarif resmi. Pertanyaan yang sering muncul di grup: **ini asalnya dari mana, dan legal nggak?**

Jawabannya: tergantung. "Token murah" bukan satu jenis barang. Ada yang sah, ada yang abu-abu, dan ada yang jelas hasil curian. Masalahnya, dari sisi pembeli ketiganya sering terlihat sama persis: endpoint yang kompatibel dengan format OpenAI, dashboard rapi, harga menggoda.

Tulisan ini fokus ke jenis yang paling gelap, yang di dunia threat intelligence sudah punya nama sendiri: **LLMjacking**.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li><b>LLMjacking</b> adalah pemakaian layanan AI dengan kredensial curian, lalu tagihannya dibebankan ke pemilik asli. Istilah ini dipopulerkan Sysdig sejak 2024.</li>
<li>Sumber key curian yang paling umum: file <code>.env</code> yang terekspos di web, repo publik, container image, dan log infostealer.</li>
<li>Key yang bocor dites bot dalam hitungan menit, bahkan detik.</li>
<li>Pembeli token murah dari sumber gelap ikut menanggung risiko: prompt dan kode mereka lewat server penadah.</li>
<li>Kami juga membedah portal pemasok key yang nyata: unggah massal, proxy wajib, dan bayaran dihitung dari pemakaian.</li>
</ul>
</div>

## Tiga asal-usul token murah

Sebelum masuk ke LLMjacking, penting membedakan dulu dari mana token murah bisa datang:

| | Gateway / aggregator | Abu-abu | Curian |
|---|---|---|---|
| Sumber | API resmi atau inference provider, dijual ulang dengan margin | Timbunan kredit trial dan kredit startup dari akun palsu, atau langganan flat-rate yang dibungkus jadi API | API key dan session token curian |
| Harga | Sedikit di atas atau setara tarif resmi, menang di kemudahan bayar | Jauh di bawah tarif resmi | Sangat jauh di bawah tarif resmi, sering "unlimited" |
| Status | Umumnya sah, selama sesuai ketentuan vendor | Melanggar Terms of Service vendor | Tindak pidana: akses tanpa hak dan penadahan |
| Tanda | Tarif per token jelas, badan usaha jelas | Sering down, model tiba-tiba "terasa beda", saldo bisa hangus | Harga tidak masuk akal, pembayaran crypto, penjual anonim |

Okta Threat Intelligence, yang beberapa bulan menyelidiki pasar gelap akses AI, menemukan penjual di forum underground dan Telegram menawarkan akses dengan diskon **70% sampai 90%** dari harga resmi. Mereka memetakan dua skema utama: **pendaftaran akun palsu** untuk memanen kredit gratis, dan **pengambilalihan akun** dengan session token atau API key curian.

Ada satu detail yang dekat dengan kita. Dalam salah satu kasus yang Okta amati, sebuah perusahaan video AI yang menawarkan free trial menerima lebih dari 105.000 percobaan pendaftaran otomatis dalam sebulan, dan sumber terbanyaknya dari Lebanon, **Indonesia**, dan Thailand.

## Rantai LLMjacking

Sysdig pertama kali menamai pola ini setelah menemukan penyerang yang mengeksploitasi server Laravel rentan, mencuri kredensial cloud di dalamnya, lalu memakai kredensial itu untuk mengakses layanan LLM di cloud korban. Temuan kuncinya: penyerang memasang **reverse proxy** untuk menjual akses itu ke orang lain, sementara pemilik akun yang membayar tagihannya.

Pola yang sama muncul lagi di kasus Storm-2139 yang dibongkar Microsoft. Kelompok ini mengambil kredensial pelanggan Azure OpenAI yang terekspos di sumber publik, mengubah kemampuan layanannya, lalu menjual ulang aksesnya ke pihak lain.

Polanya kira-kira begini:

<div class="diagram">
<svg viewBox="0 0 760 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rantai LLMjacking dari file .env yang bocor sampai pembeli token murah, dengan tagihan dibebankan ke korban">
  <defs>
    <marker id="lj1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2dd4bf"/></marker>
    <marker id="lj2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f87171"/></marker>
  </defs>
  <rect class="d-alert" x="20" y="30" width="150" height="70" rx="6"/>
  <text class="d-t" x="95" y="60" text-anchor="middle" style="fill:#f87171">key bocor</text>
  <text class="d-s" x="95" y="80" text-anchor="middle">.env, repo, image</text>
  <rect class="d-box" x="210" y="30" width="150" height="70" rx="6"/>
  <text class="d-t" x="285" y="60" text-anchor="middle">checker</text>
  <text class="d-s" x="285" y="80" text-anchor="middle">tes: key masih hidup?</text>
  <rect class="d-box" x="400" y="30" width="150" height="70" rx="6"/>
  <text class="d-t" x="475" y="60" text-anchor="middle">penadah</text>
  <text class="d-s" x="475" y="80" text-anchor="middle">key dikumpulkan</text>
  <rect class="d-box" x="590" y="30" width="150" height="70" rx="6"/>
  <text class="d-t" x="665" y="60" text-anchor="middle">reverse proxy</text>
  <text class="d-s" x="665" y="80" text-anchor="middle">key diputar bergiliran</text>
  <rect class="d-decoy" x="590" y="170" width="150" height="70" rx="6"/>
  <text class="d-t" x="665" y="200" text-anchor="middle" style="fill:#fbbf24">toko token murah</text>
  <text class="d-s" x="665" y="220" text-anchor="middle">"diskon 90%"</text>
  <rect class="d-box" x="400" y="170" width="150" height="70" rx="6"/>
  <text class="d-t" x="475" y="200" text-anchor="middle">pembeli</text>
  <text class="d-s" x="475" y="220" text-anchor="middle">prompt lewat proxy</text>
  <rect class="d-alert" x="20" y="170" width="150" height="70" rx="6"/>
  <text class="d-t" x="95" y="200" text-anchor="middle" style="fill:#f87171">pemilik key</text>
  <text class="d-s" x="95" y="220" text-anchor="middle">menerima tagihan</text>
  <path class="d-a" d="M170 65 H206" marker-end="url(#lj1)"/>
  <path class="d-a" d="M360 65 H396" marker-end="url(#lj1)"/>
  <path class="d-a" d="M550 65 H586" marker-end="url(#lj1)"/>
  <path class="d-a" d="M665 100 V166" marker-end="url(#lj1)"/>
  <path class="d-a" d="M590 205 H554" marker-end="url(#lj1)"/>
  <path class="d-a3" d="M400 205 H174" marker-end="url(#lj2)"/>
  <text class="d-s" x="287" y="196" text-anchor="middle" style="fill:#f87171">pemakaian tercatat</text>
  <text class="d-s" x="287" y="226" text-anchor="middle" style="fill:#f87171">atas nama korban</text>
  <text class="d-s" x="380" y="300" text-anchor="middle">penadah menanggung risiko paling kecil, korban menanggung tagihan, pembeli menanggung risiko data</text>
</svg>
<p class="diagram-cap">Setiap mata rantai punya peran sendiri. Yang mencuri key belum tentu yang menjual akses.</p>
</div>

Beberapa istilah di diagram itu:

- **Checker** adalah skrip yang mengetes apakah sebuah key masih aktif, biasanya dengan request sekecil mungkin supaya tidak memicu alarm. Sysdig menemukan penyerang memakai skrip open-source yang bisa memvalidasi key untuk banyak layanan sekaligus, dari Anthropic, AWS Bedrock, Google Vertex AI, sampai OpenAI.
- **Reverse proxy** di sini adalah server perantara. Pembeli mengirim prompt ke proxy, proxy meneruskannya ke layanan AI memakai key curian yang diputar bergiliran. Pembeli tidak pernah melihat key aslinya, jadi penadah bisa terus "menjual" akses tanpa membocorkan stoknya.

### Skema bayarannya

Cerita yang beredar di skena underground lokal cocok dengan pola di atas. Pemasok key jarang dibayar putus di depan. Bayarannya dihitung dari **berapa lama key bertahan** dan **berapa besar tagihan yang berhasil terbakar** sebelum pemiliknya sadar.

Logikanya sederhana. Key curian bisa mati kapan saja begitu pemiliknya melakukan revoke. Dengan skema bagi hasil seperti ini, risiko itu dialihkan ke pemasok: key yang cepat mati berarti komisi kecil atau hangus.

Riset dari Stony Brook University memperlihatkan jejak pola serupa. Peneliti menyebar 300 container image berisi key AWS, OpenAI, dan Anthropic yang benar-benar aktif. Key OpenAI yang bocor **didiamkan berminggu-minggu**, lalu saldonya dikuras habis dalam kurang dari 24 jam. Peneliti menduga key yang sudah divalidasi dijual ulang dan disimpan sampai ada pembeli yang memakainya.

## Contoh nyata: portal pemasok key

Supaya tidak cuma teori, kami melihat langsung salah satu platform yang beroperasi dengan model ini. Nama dan domainnya sengaja tidak kami sebut. Halaman depannya mayoritas berbahasa Mandarin dan menyasar **pemasok**, bukan pembeli. Pesannya: ubah kapasitas API yang "menganggur" menjadi penghasilan. Rumus bayarannya ditulis terang-terangan: penghasilan sama dengan pemakaian efektif dikali harga yang disepakati, dihitung harian. Tidak ada nama perusahaan, alamat, atau informasi badan usaha di halamannya.

Di dalam portal pemasoknya, form unggahnya kurang lebih seperti ini (digambar ulang dan disederhanakan, tanpa identitas platform):

![Ilustrasi form unggah key di portal pemasok](portal-upload.png)

Beberapa hal yang menarik dari form ini:

- **Yang diterima bukan cuma API key biasa.** Ada pasangan kredensial AWS (`AKIA...|secret`), key Bedrock, Azure, Google Vertex, sampai akun langganan **CC Max** (Claude Code) yang "diotorisasi online".
- **Unggah massal.** Satu key per baris, dalam satu batch.
- **Proxy wajib diisi.** Setiap unggahan harus memilih proxy. Artinya request ke provider AI akan keluar dari IP proxy, bukan dari lokasi pemakai sebenarnya.

Lalu ada halaman "Demand tasks", semacam daftar pesanan dari sisi platform:

![Ilustrasi daftar permintaan jenis akun di portal pemasok](portal-demand.png)

Catatan berbahasa Mandarin di kolom Note menjelaskan jenis akun yang dicari. Untuk Azure OpenAI: **wilayah US East 2, akun tier T4 ke atas**. Untuk OpenAI: **hanya menerima akun tier T4 dan T5**. Ada juga permintaan khusus untuk akun **langganan enterprise Anthropic**. Tier di sini adalah tingkatan akun berdasarkan riwayat belanja: makin tinggi tier-nya, makin besar batas pemakaian yang diberikan provider. Dengan kata lain, yang paling dicari adalah akun milik organisasi yang sudah banyak belanja, karena bisa "dibakar" lebih cepat.

Terakhir, halaman laporan pemakaian harian menampilkan kolom kuota, nilai dalam USD, dan **Share**, yaitu bagian pemasok dari pemakaian tersebut:

![Ilustrasi laporan pemakaian harian dengan kolom kuota, USD, dan share](portal-usage.png)

Di bagian bawah halaman depannya, platform ini menulis bahwa mereka hanya menerima resource API yang dimiliki atau boleh dipasok oleh pemasoknya. Masalahnya, tidak ada cara bagi platform seperti ini untuk memverifikasi bahwa sepasang kredensial AWS atau key Azure yang ditempel benar-benar milik si pengunggah. Kami tidak bisa membuktikan key tertentu di platform ini hasil curian. Tapi kalau disandingkan dengan pola di atas, semua komponennya cocok dengan kebutuhan pasar key curian: unggah massal tanpa verifikasi kepemilikan, proxy wajib, permintaan akun organisasi bertier tinggi, dan bayaran yang dihitung dari pemakaian.

Bahkan untuk akun yang benar-benar milik sendiri, menjual ulang akses langganan atau akun enterprise ke pihak ketiga seperti ini melanggar Terms of Service provider AI.

## Kenapa .env jadi incaran

File `.env` menyimpan konfigurasi aplikasi: password database, kredensial cloud, dan sekarang **API key AI**. Masalahnya, file ini sering ikut terekspos ke publik karena salah konfigurasi web server, backup yang tertinggal (`.env.bak`, `.env.old`), atau ikut ter-commit ke repo.

Skalanya tidak kecil. Unit 42 pernah membongkar kampanye pemerasan yang menyisir **110.000 domain** untuk mencari file `.env` yang terbuka, dan mengumpulkan lebih dari 90.000 variabel rahasia dari sana. Penyerangnya tidak mengeksploitasi celah di layanan cloud sama sekali. Mereka cukup memanfaatkan file `.env` yang tidak sengaja dibiarkan terbuka.

Dan kecepatannya membuat "nanti saja dibenerin" tidak lagi masuk akal:

- Eksperimen Entro Security, yang sengaja membocorkan key AWS aktif di GitHub, Pastebin, dan Reddit, mencatat percobaan pertama datang rata-rata dalam **17 menit**.
- Di riset Stony Brook tadi, bot tercepat mengetes key AWS kurang dari **8 detik** setelah image dipublikasikan.

Satu temuan lagi dari Stony Brook yang penting buat developer: semua key OpenAI dan Anthropic yang dikuras adalah key **tanpa batasan izin**. Tidak ada satu pun key yang dibatasi ikut disalahgunakan dengan cara ini.

## Risiko di sisi pembeli

Banyak yang berpikir, "Saya kan cuma beli, bukan yang mencuri." Secara hukum, memakai akses hasil curian tetap punya masalahnya sendiri. Tapi di luar soal hukum, ada risiko teknis yang lebih langsung:

- **Semua prompt lewat server penadah.** Kode sumber, data klien, API key lain yang ikut tertempel, semuanya bisa dibaca dan disimpan oleh pemilik proxy. Okta mencatat penyedia pasar gelap justru berkepentingan mengumpulkan telemetri dari penggunanya.
- **Bait and switch.** Yang diiklankan model frontier, yang dijalankan di belakang bisa model lain yang jauh lebih murah, dan pembeli sulit membuktikannya.
- **Saldo hangus.** Begitu stok key mati atau akun-akun penampungnya diblokir vendor, layanan tutup dan saldo ikut hilang.
- **Ikut terseret investigasi.** Pemakaian tercatat di akun korban, dan jejak request-nya mengarah ke infrastruktur yang kamu pakai.

Untuk pekerjaan klien, laporan pentest, atau apa pun yang berisi data orang lain, aturannya sederhana: jangan lewat proxy yang asal-usul aksesnya tidak jelas.

## Cara melindungi key kamu

Kalau kamu developer atau mengelola aplikasi yang memakai API AI:

1. **Pastikan `.env` tidak bisa diakses dari web.** Coba buka `https://domainkamu/.env` dan variasi backup-nya di situs kamu sendiri. Kalau ada yang bisa diunduh, anggap semua isinya sudah bocor.
2. **Batasi izin setiap key.** Pisahkan key per aplikasi dan per lingkungan, dan beri izin seminimal mungkin. Key yang dibatasi jauh lebih tidak menarik untuk dijual.
3. **Pasang batas pengeluaran yang benar-benar memblokir**, bukan sekadar notifikasi. Cek apakah pengaturan budget di provider kamu hanya mengirim peringatan atau benar-benar menghentikan pemakaian.
4. **Pakai allowlist IP** kalau provider mendukung, supaya key curian gagal dipakai dari luar jaringan kamu.
5. **Scan secret sebelum publish**, baik ke repo maupun ke container registry.
6. **Key yang pernah publik, walau sebentar, anggap sudah dicuri.** Revoke, ganti, lalu periksa riwayat pemakaian dan tagihannya. Menghapus file atau commit saja tidak cukup.

## Penutup

Token AI murah itu seperti barang elektronik murah di pasar gelap. Sebagian memang dari distributor yang pintar cari celah harga. Sebagian lagi jatuh dari truk, dan ada orang lain yang menanggung kerugiannya.

Bedanya, di kasus ini korbannya bisa saja kamu sendiri, hanya gara-gara satu file `.env` yang lupa diamankan.

Semoga bermanfaat. Stay curious, stay safe.

**Referensi:**

- [Sysdig: LLMjacking, Stolen Cloud Credentials Used in New AI Attack](https://sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack/)
- [Sysdig: The Growing Dangers of LLMjacking](https://sysdig.com/blog/growing-dangers-of-llmjacking/)
- [Okta: Inside the underground market for AI access](https://www.okta.com/newsroom/articles/inside-the-underground-market-for-ai-access/)
- [Okta Threat Intelligence: Free tokens for sale](https://www.okta.com/blog/threat-intelligence/free_tokens_for_sale/)
- [Malwarebytes: A bot tested an AWS key within 8 seconds of exposure (riset Stony Brook University)](https://www.malwarebytes.com/blog/ai/2026/11/a-bot-tested-an-aws-key-within-8-seconds-of-exposure)
- [Entro Security via NHI Mgmt Group: LLMjacking, How Attackers Hijack AI Using Compromised NHIs](https://nhimg.org/LLMjacking-how-attackers-hijack-ai-using-compromised-nhis)
- [Unit 42: Leaked Environment Variables Allow Large-Scale Extortion Operation in Cloud Environments](https://unit42.paloaltonetworks.com/large-scale-cloud-extortion-operation/)
- [Microsoft: Disrupting a global cybercrime network abusing generative AI](https://blogs.microsoft.com/on-the-issues/2025/02/27/disrupting-cybercrime-abusing-gen-ai/)
