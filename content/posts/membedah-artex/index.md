---
title: "Membedah ARTEX: AI Pentest Agent yang Diadopsi Penyerang, dan Cara Mendeteksinya"
date: 2026-12-10T20:30:00+07:00
url: /membedah-artex/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Tools]
tags: [ARTEX, AI Agent, LLM, Red Team, Threat Hunting, Detection Engineering]
description: "Teardown teknis TegalSec atas ARTEX, framework AI pentest multi-agent: arsitektur planner-worker dan dual graph, evolusi OPSEC user-agent, risiko console yang terekspos, cara mendeteksinya dari log, dan cara memasangnya dengan aman."
cover:
  image: cover.png
  alt: "Membedah ARTEX, AI pentest agent multi-agent"
  relative: true
---

Beberapa minggu terakhir, nama **ARTEX** muncul di mana-mana. ARTEX adalah console *autonomous penetration testing*: operator cukup mengetik target dan tujuan dalam bahasa biasa, lalu sekumpulan agent LLM memetakan aset, memilih tool, menjalankannya, dan mencatat temuan sendiri. ARTEX dirilis open source (AGPL-3.0) oleh developer dengan nick **Autumn-27**. Tak lama kemudian alat ini dipakai aktor ancaman, dan repo aslinya ditarik pada 8 Oktober 2026. Tapi fork-nya tetap hidup dan terus dikembangkan.

Kami ikut membedahnya karena dua hal. Pertama, ini contoh nyata bagaimana *agentic AI* mengubah ritme serangan. Kedua, seorang teman kami menemukan console ARTEX yang terbuka ke internet, lengkap dengan daftar temuan terhadap target sungguhan.

Yang kami analisis adalah fork **RuoJi6/ARTEX** (commit `c556195`, 9 Desember 2026). Kami membaca source code-nya langsung, lalu membandingkannya dengan teardown publik untuk fork lain. Tidak ada satu pun target yang kami serang.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>ARTEX = backend Go + console Next.js + PostgreSQL. Agent <b>planner</b> menentukan arah, beberapa <b>worker</b> mengeksekusi tool sungguhan (nuclei, sqlmap, ffuf, dan lainnya), dan semua fakta disimpan di dua graph: <b>aset</b> dan <b>eksplorasi</b>.</li>
<li>Versi terbaru sengaja menghapus user-agent khas ARTEX dan menggantinya dengan pool 20 UA browser acak. <b>Deteksi berbasis UA sudah tidak bisa diandalkan.</b> Yang tersisa adalah perilaku dan fingerprint TLS.</li>
<li>Console-nya menyimpan API key LLM, rekaman trafik, kredensial, dan temuan. Di fork yang kami bedah, compose bawaannya mem-publish port <code>8787</code> dan <code>8788</code> ke <b>semua interface</b>. Ribuan console ditemukan terekspos.</li>
<li>Untuk blue team, polanya bisa dikenali: banyak keluarga client dari satu IP, ritme request yang metronomik, dan tool yang jalan dari parent tak wajar.</li>
</ul>
</div>

## Arsitektur

ARTEX dikemas sebagai satu binary Go yang sudah menyertakan frontend Next.js, ditambah PostgreSQL. Di deployment Docker fork RuoJi6, komponennya lebih banyak:

| Service | Fungsi |
|---|---|
| `artex` | Backend + console web, listen di `:8787` |
| `postgres` | Graph aset, graph eksplorasi, catatan LLM, temuan |
| `artex-gateway` | Transparent gateway (TUN/netstack) untuk trafik sandbox |
| `artex-sandbox` | Container non-root yang di-spawn per eksekusi tool |
| `docker-socket-proxy` | Perantara terbatas ke Docker socket untuk men-spawn sandbox |

Fork lain yang dibedah publik masih memakai pola dua container (`artex` + `postgres`) tanpa sandbox terpisah. Jadi keamanan eksekusinya sangat bergantung pada fork mana yang dipakai.

### Siapa mengerjakan apa

Dari source code, pembagian perannya jelas dan cukup ketat:

<div class="chain">
  <div class="ch"><b>Goals agent</b><span>Mengubah instruksi operator ("cari celah di aplikasi X") jadi node tujuan beserta batasan allow/deny.</span></div>
  <div class="ch"><b>Main agent</b><span>Antarmuka untuk manusia. Operator mengobrol dengannya, dan main agent bisa membaca state lalu menyuntikkan petunjuk ke planner. Ia tidak menjalankan loop otonom.</span></div>
  <div class="ch"><b>Planner</b><span>Satu-satunya pembuat <i>intent</i>. Ia bangun setiap kali graph berubah, membaca rute eksplorasi, menilai apakah tujuan sudah tercapai, lalu melempar 0..N intent ke antrean (<i>frontier</i>).</span></div>
  <div class="ch"><b>Worker</b><span>Mengambil <b>satu</b> intent, mengerjakannya dengan tool sungguhan (bash + toolchain Kali, lewat proxy perekam), menulis fakta yang ditemukan kembali ke graph, lalu berhenti. Beberapa worker jalan paralel, defaultnya tiga.</span></div>
</div>

Desain "worker tidak boleh berimprovisasi" ini menarik. Arah eksplorasi hanya diputuskan planner, sementara worker cuma eksekutor. Hasilnya lebih terkendali daripada satu agent yang dibiarkan berjalan sendiri, dan setiap langkah punya jejak di graph.

### Dua graph

- **Asset graph**: domain, subdomain, IP, port, endpoint. Graph ini dipakai bersama lintas task, jadi aset dari satu engagement bisa dipakai lagi di engagement lain. ARTEX juga bisa menarik aset langsung dari ScopeSentry, platform asset discovery buatan author yang sama.
- **Exploration graph**: dibuat per task. Isinya node intent → fakta → temuan, dengan relasi seperti `yields`, `derived_from`, dan `spawns`. Supaya konteks LLM tidak meledak, ada mekanisme *cold-node compaction*: cabang yang sudah lama tidak disentuh diringkas jadi digest.

### Toolchain, guard, dan proxy

Image Docker-nya membawa tool yang sudah dipin versinya: **nuclei, httpx, subfinder, katana, ffuf, dalfox, sqlmap, bbot**, Playwright untuk browser automation, ditambah nmap, dig, netcat, dan teman-temannya. Skill tambahan bisa dipasang sebagai folder `SKILL.md`. Fork yang dibedah Exaforce membawa 10 skill, termasuk skill eksploit PHP dan riset bypass EDR. Fork RuoJi6 yang kami bedah hanya membawa tiga: `api-recon`, `playwright-cli`, dan `scopesentry`.

Ada tiga mekanisme kontrol:

- **Guard** memeriksa setiap tool call sebelum dijalankan. Perintah destruktif ditolak, dan tool call bisa ditahan untuk persetujuan manusia. Tapi di fork yang dibedah Exaforce, **LLM judge dan approval per target mati secara default**.
- **Proxy perekam (MITM)** di `127.0.0.1:8788` merekam seluruh trafik HTTP worker untuk dijadikan bukti temuan.
- **Pengatur ritme** mengatur kecepatan request per host dengan rate, jitter, dan backoff dalam tiga profil: `quiet`, `balanced`, `aggressive`. Ini penting nanti untuk deteksi.

## Evolusi OPSEC: user-agent yang menghilang

Repo fork RuoJi6 punya dokumen khusus (`HTTP_USER_AGENT.md`) yang mencatat audit semua identitas HTTP. Berikut yang **dihapus** di versi terbaru:

| UA lama | Asal |
|---|---|
| `norma/0.4` | WebFetch bawaan SDK agent |
| `artex-enrich/1.0` | Probe auto-enrichment aset |
| `artex-egress-probe/1.0` | Cek konektivitas keluar |
| `spa-api-recon` | Template crawler/recon API |
| `artex-selfupdate` | Pengecekan update ke GitHub |

Semuanya diganti dengan **pool 20 UA browser** (Chrome, Edge, Firefox, Safari versi terbaru) yang diacak per request, dan bisa dipaksa ke nilai tertentu lewat `ARTEX_HTTP_USER_AGENT`.

Implikasinya buat defender: aturan WAF atau SIEM yang mencari string `artex` di user-agent hanya akan menangkap instance versi lama. Dokumen yang sama juga mengakui keterbatasannya sendiri: **mengacak UA tidak mengubah fingerprint TLS, cookie, atau ciri lain**. Semua request tetap keluar dari stack HTTP milik Go, dan di situlah celah deteksinya.

## Console yang terekspos

Console ARTEX berisi hal-hal yang sangat berharga:

- **API key LLM** milik operator (OpenAI, Anthropic, DeepSeek, Qwen, atau endpoint reseller);
- **Rekaman trafik** lengkap dari proxy MITM beserta CA certificate-nya;
- **Kredensial** yang dimasukkan operator, akun yang didaftarkan agent, dan sesi yang ditangkap ekstensi browser bawaannya;
- **Daftar target dan temuan**, yang sering berisi celah valid di sistem produksi yang belum ditambal.

Di sisi lain, konfigurasi bawaannya tidak terlalu protektif. Ini yang kami verifikasi langsung dari kode fork RuoJi6:

- Binary-nya listen di `:8787`, artinya **semua interface**, dan `docker-compose.yml` mem-publish `8787:8787` **dan** `8788:8788` (proxy perekam). Di VPS tanpa firewall, console langsung bisa diakses dari internet.
- Password admin tidak ada saat instalasi. **Kunjungan pertama ke console diarahkan ke halaman setup untuk membuatnya.** Kalau instance baru sudah menghadap internet sebelum pemiliknya sempat setup, siapa pun yang datang duluan bisa jadi admin.
- Sesi memakai JWT HS256 yang berlaku **7 hari**, dan token juga diterima lewat query string (untuk koneksi SSE). Akibatnya token bisa ikut tercatat di log proxy atau riwayat browser.
- Lapisan HTTP Basic Auth tambahan memang tersedia, tapi harus diaktifkan sendiri.

Skalanya tidak kecil. Censys menghitung sekitar **1.465 console ARTEX yang terekspos** pada awal November 2026, sebagian besar di port default 8787. Analis lain bahkan bisa merekonstruksi operasi seorang aktor ancaman karena operator itu membiarkan direktori home server-nya terbuka tanpa password di samping console-nya.

Ironis: alat yang dipakai untuk menyerang justru jadi bocoran terbesar tentang penggunanya.

## Mendeteksi ARTEX dari sisi korban

Karena UA sudah diacak, kita harus melihat **perilakunya**. Teardown Exaforce merangkum delapan pola yang kalau muncul bersamaan cukup kuat menunjukkan agent seperti ARTEX:

1. Tiga atau lebih keluarga client (curl, python-requests, scanner, browser) dari **satu IP** dalam hitungan jam
2. **Satu fingerprint TLS (Go) dengan banyak user-agent**
3. Ritme request yang **metronomik**: jeda konsisten sekitar 500, 200, atau 50 ms sesuai profil
4. Mundur sopan setelah `429`/`503`, lalu kembali di kecepatan yang sama
5. Banyak percobaan injection/traversal/auth, tapi **nol** request `DELETE`
6. Probing objek yang dibatasi, misalnya mencoba paling banyak tiga ID lain
7. Registrasi akun yang langsung diikuti pemakaian non-browser dalam hitungan menit
8. Cookie sesi berpindah dari browser sungguhan ke tool

Pola 1 dan 3 bisa langsung dicek dari access log web server. Contoh untuk format log combined (nginx/Apache):

```bash
LOG=/var/log/nginx/access.log

# IP dengan jumlah user-agent berbeda terbanyak (pola 1 & 2)
awk -F'"' '{split($1,a," "); print a[1] "\t" $6}' "$LOG" \
  | sort -u | cut -f1 | sort | uniq -c | sort -rn | head -20

# untuk satu IP mencurigakan: jeda antar-request dalam detik (pola 3)
IP=203.0.113.10
grep "^$IP " "$LOG" | sed -E 's/.*\[([^]]+)\].*/\1/' \
  | while read -r t; do date -d "$(echo "$t" | sed 's#/# #g; s#:# #')" +%s; done \
  | awk 'NR>1{print $1-prev} {prev=$1}' | sort -n | uniq -c | sort -rn | head
```

Kalau satu IP memakai belasan UA "browser" berbeda dan jeda antar-request-nya menumpuk di angka yang sama, hampir pasti itu bukan manusia.

Untuk pola 2, butuh data fingerprint TLS (JA3/JA4) dari reverse proxy, WAF, atau sensor jaringan. Cari satu fingerprint yang mengaku sebagai Chrome, Firefox, dan Safari sekaligus.

Di level endpoint (misalnya kalau ARTEX dijalankan dari server yang sudah dikuasai), artefak yang lebih kuat adalah:
- proses `artex` yang menjadi parent dari `bash`, nmap, nuclei, sqlmap, dan sejenisnya;
- environment proses anak berisi `SSL_CERT_FILE`/`REQUESTS_CA_BUNDLE`/`NODE_EXTRA_CA_CERTS` yang menunjuk ke `mitmproxy-ca-cert.pem` dan `HTTP_PROXY` ke port 8788;
- listener di 8787/8788, dan direktori `data/traffic/`, `data/tasks/`, `keys/jwt.key`;
- trafik HTTPS keluar ke API LLM dari host yang seharusnya tidak punya urusan dengan LLM.

Satu hal yang sering terlupa: semua ini cuma mempercepat serangan lama. Yang diincar ARTEX tetap celah klasik: injection, file upload, auth yang lemah, dan aplikasi usang. Fundamentalnya tidak berubah. Bedanya, sekarang semua itu dicoba dengan kecepatan mesin.

## Kalau kamu memakainya untuk pentest

ARTEX menarik untuk red team dan riset, dan lisensinya memang ditujukan untuk belajar, riset, dan validasi lokal. Kalau mau mencobanya, pasang dengan disiplin:

- **Jangan pernah menghadapkan console ke internet.** Ubah port di compose jadi `127.0.0.1:8787:8787` dan `127.0.0.1:8788:8788`, lalu akses lewat SSH tunnel atau VPN.
- **Langsung setup password** begitu container hidup, sebelum mengerjakan hal lain. Aktifkan juga lapisan HTTP Basic Auth.
- **Nyalakan approval gate dan aturan scope.** Batasi target secara eksplisit (allowlist) supaya agent tidak "berkreasi" ke aset di luar izin.
- **Pakai API key LLM khusus** dengan limit budget, jangan key utama.
- **Perlakukan folder `data/` seperti data klien**: isinya rekaman trafik, kredensial, dan temuan. Enkripsi disk-nya, dan hapus setelah engagement selesai.
- **Hanya untuk target yang kamu punya izin tertulisnya.** Agent yang otonom tidak memindahkan tanggung jawab hukum dari operatornya.

---

Ada yang sudah mencoba ARTEX di lab, menemukan pola trafik serupa di log, atau ingin bertukar rule deteksi? Ngobrol di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- RuoJi6, [ARTEX (fork)](https://github.com/RuoJi6/ARTEX), commit `c556195`, termasuk `HTTP_USER_AGENT.md`, `docker-compose.yml`, `server/auth.go`
- Exaforce, [Inside ARTEX: a technical teardown of an AI pentest tool](https://www.exaforce.com/blogs/inside-artex-technical-teardown)
- SOC Prime, [ARTEX Detection: Hunting the AI Pentest Framework Turned Attack Platform](https://socprime.com/blog/artex-detection-hunting-the-ai-pentest-framework-turned-attack-platform/)
- AhnLab ASEC, [The Threat of AI-Driven Autonomous Penetration Testing, as Examined by ARTEX](https://asec.ahnlab.com/en/95845/)
- Have I Been Squatted, [Inside an ARTEX operator's AI pentest box](https://haveibeensquatted.com/blog/inside-an-artex-operators-ai-pentest-box)
