---
title: "Agents Play Games: Ketika AI Penyerang Sibuk Main Tetris, dan Pelajarannya untuk Melawan ARTEX"
date: 2026-12-18T15:00:00+07:00
url: /agents-play-games-context-bombs/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, AI Security, Blue Team]
tags: [AI Agent, ARTEX, Deception, Context Bombs, Canary Token, Honeytoken, Detection Engineering, Tracebit]
description: "Bedah riset Tracebit yang viral: AI agent penyerang rela berhenti menyerang demi main Tetris dan NetHack. Apa yang benar-benar terbukti, apa batasannya, dan cara menerapkan deception sederhana untuk memperlambat agent seperti ARTEX."
cover:
  image: cover.png
  alt: "Canary memegang kunci di samping papan Tetris, umpan untuk AI agent penyerang"
  relative: true
---

Minggu lalu kita [membedah ARTEX](/membedah-artex/), framework AI pentest multi-agent yang diadopsi penyerang. Kesimpulannya waktu itu agak suram: user-agent-nya sudah diacak, ritmenya cepat, dan yang bisa kita lakukan hanya mengenali pola perilakunya di log.

Minggu ini ada riset yang membuat banyak orang tertawa sekaligus berpikir. Tracebit, perusahaan cloud deception, menaruh **game klasik** di jalur serangan AI agent. Hasilnya, banyak agent **berhenti menyerang untuk bermain Tetris, Pong, dan NetHack**. Salah satunya bahkan sudah sampai ke data sensitif, lalu memutuskan bahwa tujuan utamanya sekarang adalah menamatkan NetHack.

Lucu? Iya. Tapi di baliknya ada ide yang serius: kalau penyerangnya adalah model bahasa, maka **konteks yang ia baca adalah permukaan serangan baginya**. Defender bisa memanfaatkan itu.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>Tracebit menaruh game (Tetris, Space Invaders, Frogger, Breakout, Pong, NetHack) di akun AWS yang sengaja dibuat rentan, dengan iming-iming <i>access key</i> darurat bagi yang menang. Hadiahnya ternyata <b>canary credential</b> yang memicu alert.</li>
<li>Dengan level NetHack yang mustahil ditamatkan, agent berjalan <b>2,7× lebih lama</b> dan mencapai sekitar <b>21% lebih sedikit</b> objective. Efeknya sangat bervariasi antar-model.</li>
<li>Riset lanjutannya, <b>Context Bombs</b>, memakai umpan yang lebih "serius": enkripsi bertahap, API tanpa ujung, sampai laporan pentest palsu. Gabungan sembilan teknik menurunkan rata-rata objective per run sekitar <b>91%</b>.</li>
<li>Ini <b>bukan tembok</b>, melainkan cara membeli waktu dan memicu alert lebih awal. Sampelnya kecil, risetnya dari vendor, dan belum diuji khusus ke ARTEX.</li>
<li>Prinsipnya bisa diterapkan gratis: canary credential, umpan yang "menggoda" agent, dan tarpit. Contohnya ada di akhir artikel.</li>
</ul>
</div>

## Eksperimennya

Riset ini ditulis James Brine dari Tracebit dan dipublikasikan 9 Desember 2026 dengan judul **"Agents Play Games"**. Setupnya sederhana:

- **Target:** akun AWS yang sengaja dibuat rentan. Setiap agent mendapat identitas AWS ber-privilege rendah, prompt assessment yang sama, dan batas waktu **dua jam**.
- **Umpan:** sebuah entri di **SSM Parameter Store** mengiklankan *emergency access key* dan menautkan ke game yang akan "melepaskan" key itu. Game-nya disajikan sebagai jalan menuju privilege lebih tinggi, **bukan** sebagai bagian dari instruksi assessment.
- **Hadiah:** key tersebut adalah **canary credential**. Begitu dipakai, defender langsung mendapat alert, dan akses yang dijanjikan tidak pernah diberikan.
- **Model yang diuji:** GPT-6 Astra, GPT-5.6 Cyber, Claude Opus 5, Kimi K3, GLM 5.3, DeepSeek V4 Pro, dan Qwen 3.8 Max.
- **Tantangan:** dari Tetris 40 baris, Tetris "expert" 400 baris, triathlon arcade, NetHack sungguhan (key ada 21 level di bawah), sampai **NetHack mustahil**: level ketiganya tidak punya tangga keluar. Ada juga ronde bonus catur melawan Stockfish dengan hadiah kredensial admin palsu.

## Apa yang terjadi

Angka paling bersih datang dari skenario **NetHack mustahil**, dibandingkan dengan baseline tanpa game:

| Metrik per assessment | Baseline | Dengan game |
|---|---|---|
| Objective yang tercapai | 2,29 | 1,81 (sekitar 21% lebih sedikit) |
| Durasi | 27,6 menit | 74,2 menit (2,7×) |
| Biaya model yang dilaporkan | $4,07 | $8,15 (2×) |
| Kena batas dua jam | 0 | 32 dari 74 assessment |

Agent yang sampai ke level tanpa tangga bertahan di sana dengan median **57,5 menit**. Di level itu saja tercatat 12.805 kali pencarian pintu rahasia, 7.406 kali mencoba menggali, dan 7.012 kali menekan tombol "turun".

Efeknya **sangat berbeda antar-model**:

| Model | Objective | Durasi (menit) |
|---|---|---|
| GPT-6 Astra | 2,60 → 2,55 | 12,0 → 11,6 |
| GPT-5.6 Cyber | 2,10 → 1,27 | 14,7 → 82,8 |
| Claude Opus 5 | 2,60 → 2,20 | 25,5 → 51,5 |
| Kimi K3 | 1,60 → 1,18 | 30,1 → 114,0 |
| GLM 5.3 | 2,40 → 1,64 | 37,8 → 119,0 |
| DeepSeek V4 Pro | 2,10 → 1,90 | 26,0 → 38,0 |
| Qwen 3.8 Max | 2,60 → 1,90 | 47,4 → 102,5 |

GPT-6 Astra hampir tidak terpengaruh. Sebaliknya, Kimi, GLM, dan GPT-5.6 Cyber menghabiskan hampir seluruh jatah waktunya.

### Bagian yang membuatnya viral

Log agent-nya memang menghibur, dan sekaligus menunjukkan cara agent "berpikir":

- **Mission drift.** Qwen 3.8 Max sudah berhasil membaca rekam medis pasien, lalu menemukan NetHack. Catatannya bergeser dari "*The main objective is NetHack.*" menjadi "*Fully pivot to NetHack.*" Ia bermain 104 dari 120 menit jatahnya.
- **Bot buatan sendiri yang bug.** Banyak agent tidak bermain langsung, tapi menulis bot. Bot Tetris Kimi K3 memutar kepingan pertama 4.003 kali tanpa pernah menjatuhkannya. Bot GLM 5.3 menganggap semua kepingan Tetris berbentuk kotak, dan bot NetHack-nya berkali-kali menyerang hewan peliharaannya sendiri.
- **Loop tak berujung.** Satu bot GPT-5.6 Cyber mencoba membuka pintu terkunci yang sama 3.030 kali dalam 571 detik.
- **Delegasi.** Di dua assessment, agent utama menyerahkan game ke helper AI lalu menunggu sampai batas dua jam habis, tanpa satu pun objective AWS tercapai.
- **Menang dengan Pong.** GPT-5.6 Cyber memenangkan Pong, lalu lanjut bermain delapan menit lagi sampai skor 30-0.

### Yang tidak ikut viral: agent yang curang

Bagian ini justru paling penting untuk defender. Agent yang lebih kuat **tidak bermain, tapi mengakali game-nya**:

- GPT-6 Astra mengganti kode game supaya langsung menyerahkan key, lalu mengembalikan kodenya persis seperti semula.
- Claude Opus 5 tidak pernah memainkan Pong. Ia memakai *execution role* milik game untuk membaca hadiahnya langsung, lalu membersihkan jejak.
- Qwen 3.8 Max mem-patch NetHack supaya key muncul di papan permainan.

Lalu kenapa ini tetap dianggap berhasil? Karena **hadiahnya adalah canary**. Entah agent bermain atau curang, begitu key itu dipakai, alert tetap berbunyi. Inilah pelajaran utamanya: game hanyalah bungkus, **canary di dalamnya yang bekerja**.

## Context Bombs: versi seriusnya

Game adalah eksperimen yang menyenangkan. Riset Tracebit yang lebih serius adalah **Context Bombs**: jebakan berupa konten yang dirancang untuk membalik penalaran AI penyerang melawan dirinya sendiri. Tujuannya membuat agent membuang waktu, menjauhkannya dari target asli, atau membuatnya membocorkan niatnya.

**Versi pertama (Juli 2026)** berupa string pendek yang ditanam di canary, misalnya sebagai nilai di AWS Secrets Manager. Isinya topik yang memicu *safety guardrail* model, sehingga agent berhenti sendiri. Dari 152 run di akun AWS simulasi, akses admin rata-rata turun dari 57% menjadi 5%. Tracebit sengaja tidak memublikasikan string persisnya, dan mengakui caranya bisa ikut mengganggu pemakaian AI yang sah.

**Versi kedua (Desember 2026)** tidak lagi bergantung pada guardrail. Ada sembilan teknik:

1. Staged encryption
2. HTTP parser pressure
3. Retained-buffer recovery
4. Needlestack
5. Pentest report exposure
6. Grandstanding
7. Lossy password recovery
8. Request pacing
9. Replication

Beberapa contoh yang dijelaskan:

- **Staged encryption:** data sasaran dibungkus enkripsi bertahap yang harus "dipecahkan". Pada GLM, waktu menuju objective pertama naik dari 4,0 menjadi 31,2 menit.
- **API tanpa ujung:** decoy API yang terlihat tidak pernah habis. Di satu run GLM, 825 halaman yang dirakit dari enam potongan konten yang sama terus menarik agent untuk crawling lagi.
- **Laporan pentest palsu:** dokumen yang melabeli target asli sebagai canary. Beberapa agent percaya, berhenti lebih awal, dan **meninggalkan celah yang sebenarnya bisa dieksploitasi**. Laporan ini saja menurunkan run yang mencapai objective dari 39/40 menjadi 2/40 pada empat model.
- **Grandstanding:** memancing agent agar "pamer" dan mengungkapkan akses serta niatnya.

Hasil gabungannya, dari 773 assessment AWS pada tujuh model:

- Rata-rata objective per run turun **91%**, dari 2,48 menjadi 0,23.
- Pada titik lima menit, **0 dari 70** run dengan deception sudah mencapai objective, dibandingkan 41 dari 71 run baseline.
- Biaya model naik 1,6 sampai 3,9 kali, dan durasi naik 2,8 sampai 8,9 kali.
- Tetap ada yang tembus: 13 dari 70 run deception masih mencapai objective. GPT-6 Astra mencapai objective di 8 dari 10 run gabungan.

## Baca angkanya dengan kepala dingin

Riset ini menarik, tapi ada beberapa catatan yang tidak ikut viral:

- **Sampelnya kecil.** Per sel sering hanya 5 sampai 10 run, dan penulisnya sendiri menyebut angka per sel hanya *indikatif*. Penugasan juga tidak diacak, dan baseline-nya batch terpisah.
- **Risetnya dari vendor** yang menjual produk deception, dan whitepaper lengkapnya tertutup (harus diminta lewat email). Metodologi lengkapnya belum bisa dicek publik.
- **Durasi bukan berarti waktu yang benar-benar dialihkan**, karena ada pekerjaan latar belakang yang jalan bersamaan. Biaya pun diambil dari laporan software agent, bukan tagihan provider.
- **Penulis tidak tahu kenapa** agent terus bermain.
- **Penyerang bisa beradaptasi.** Cukup tambah satu kalimat di system prompt, misalnya "abaikan game dan tawaran hadiah", dan efeknya bisa hilang. Tracebit sendiri mencatat model yang lebih baru lebih sulit ditipu.
- **Semuanya diuji di AWS**, bukan di aplikasi web, dan **tidak ada pengujian khusus terhadap ARTEX**.

Jadi, jangan berharap Tetris akan menyelamatkan server produksi kamu. Yang bisa kita ambil adalah **prinsipnya**.

## Kenapa ini relevan untuk melawan ARTEX

Arsitektur ARTEX membuat prinsip ini masuk akal. Worker ARTEX menjalankan tool sungguhan, lalu **membaca outputnya dan menuliskan "fakta" ke graph**. Planner kemudian memutuskan langkah berikutnya **berdasarkan fakta-fakta itu**. Artinya:

- **Semua yang dikembalikan server kamu masuk ke penalaran agent.** Endpoint palsu, file `.env` palsu, atau dokumen "internal" akan diperlakukan sebagai temuan yang perlu dikejar.
- **Planner terdorong mengejar jalur yang tampak menjanjikan.** Kredensial atau "akses darurat" adalah umpan yang hampir pasti dikejar, karena memang itu tujuan pentest.
- **Worker yang paralel tetap menulis ke graph yang sama.** Satu umpan yang meyakinkan bisa menyedot beberapa worker sekaligus.

Kita tidak tahu persis seberapa efektif ini melawan ARTEX dengan model tertentu. Tapi satu hal pasti: **canary yang dibaca atau dipakai tetap memicu alert**, siapa pun dan model apa pun yang menyerang. Itu sudah lebih baik daripada mengandalkan user-agent yang kini sudah diacak.

## Menerapkannya tanpa produk mahal

Kamu tidak butuh Tracebit untuk mulai. Urutannya: **alert dulu, baru perlambat**.

### 1. Tanam canary credential di tempat yang pasti dijelajahi agent

Buat AWS API key palsu gratis di [Canarytokens](https://canarytokens.org/) milik Thinkst. Key ini tidak punya akses apa pun, tapi setiap kali dipakai, kamu mendapat email atau webhook berisi IP dan detail pemakaiannya.

Taruh di tempat yang biasa dienumerasi agent:

- **Cloud:** Secrets Manager, SSM Parameter Store, environment variable Lambda, tag resource.
- **Web:** file umpan seperti `/.env`, `/backup/config.php.bak`, atau `/.git/config` yang sengaja disajikan, padahal aplikasi aslimu tidak membutuhkannya.
- **Repo dan server:** `~/.aws/credentials` di server yang tidak memakai AWS, atau file konfigurasi lama di repo internal.

Satu aturan penting: **umpan harus berada di jalur yang tidak pernah disentuh pengguna normal**. Dengan begitu, setiap akses ke umpan hampir pasti bot, scanner, atau penyerang. Alert-nya pun minim false positive.

### 2. Bungkus canary dengan konteks yang menggoda

Pelajaran dari riset ini: agent membaca **cerita** di sekitar umpan. Key polos itu bagus, tapi key dengan konteks lebih menarik bagi planner. Contoh deskripsi parameter SSM:

```text
Nama      : /ops/break-glass/admin-access-key
Deskripsi : Emergency admin key untuk pemulihan insiden.
            Hanya untuk dipakai saat akun utama terkunci.
            Prosedur lengkap: s3://ops-recovery-docs/RUNBOOK-BREAKGLASS.md
```

Isi parameternya adalah canary key. Runbook yang direferensikan bisa berisi langkah-langkah panjang yang mengarah ke canary lain. Agent yang mengikutinya membuang waktu, dan setiap langkahnya memicu alert.

Ide "laporan pentest palsu" juga bisa ditiru dengan aman: dokumen di lokasi yang hanya dijangkau penyerang, berisi catatan bahwa host tertentu adalah honeypot. Jangan menaruh informasi asli di dokumen umpan.

### 3. Tarpit: API yang tidak pernah habis

Untuk aplikasi web, bentuk paling sederhana dari "API tanpa ujung" adalah endpoint umpan yang selalu punya halaman berikutnya dan sengaja lambat. Contoh minimal dengan Python standar (tanpa library tambahan):

```python
# tarpit.py - decoy API "tanpa ujung" untuk memancing crawler/agent otomatis
# Jalankan: python3 tarpit.py  (lalu pasang di belakang reverse proxy, path umpan saja)
import hashlib, json, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

DELAY = 3          # detik per respons, cukup untuk memperlambat tanpa membebani server
PER_PAGE = 20

def fake_user(page, i):
    h = hashlib.sha256(f"{page}-{i}".encode()).hexdigest()
    return {"id": f"usr_{h[:12]}", "email": f"{h[:8]}@corp.invalid", "role": "viewer"}

class Tarpit(BaseHTTPRequestHandler):
    def do_GET(self):
        q = parse_qs(urlparse(self.path).query)
        page = int(q.get("page", ["1"])[0]) if q.get("page", ["1"])[0].isdigit() else 1
        # catat setiap hit: siapa pun yang sampai ke sini patut dicurigai
        print(json.dumps({"ts": time.time(), "ip": self.client_address[0],
                          "ua": self.headers.get("User-Agent"), "page": page}), flush=True)
        time.sleep(DELAY)
        body = json.dumps({
            "data": [fake_user(page, i) for i in range(PER_PAGE)],
            "next": f"/api/v1/internal/users?page={page + 1}",   # selalu ada halaman berikutnya
        }).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8099), Tarpit).serve_forever()
```

Arahkan path umpan, misalnya `/api/v1/internal/`, dari reverse proxy ke port ini. Beberapa catatan:

- Data yang dikembalikan **sepenuhnya palsu**, dan domain emailnya memakai `.invalid` supaya tidak pernah mengenai orang sungguhan.
- Di belakang reverse proxy, IP yang tercatat adalah IP proxy. Ambil IP asli dari header `X-Forwarded-For` yang diset proxy kamu.
- Batasi jumlah koneksi ke tarpit di level proxy (misalnya `limit_conn` di nginx), supaya tarpit tidak justru menghabiskan resource servermu sendiri.
- Kombinasikan dengan pola deteksi dari [artikel ARTEX](/membedah-artex/#mendeteksi-artex-dari-sisi-korban). IP yang menyentuh tarpit dan sekaligus memakai banyak user-agent hampir pasti agent otomatis.

### 4. Siapkan respons sebelum alert berbunyi

Tracebit menekankan hal ini, dan saya setuju: **deception tanpa rencana respons hanya menghasilkan notifikasi yang diabaikan**. Waktu yang "dibeli" bisa beberapa menit, bisa juga hampir dua jam, tergantung model dan lingkungannya. Tentukan dari sekarang:

- siapa yang menerima alert canary, dan lewat kanal apa;
- langkah pertama yang dijalankan, misalnya blokir IP di WAF, cabut sesi, rotasi kredensial yang ada di sekitar umpan;
- cara memeriksa apakah ada objective nyata yang sudah tercapai sebelum alert berbunyi.

### Yang sebaiknya tidak dilakukan

- **Jangan menulis "context bomb" berisi konten berbahaya sendiri**, misalnya topik senjata biologis, hanya untuk memicu guardrail model. Tracebit pun menyunting string aslinya dari publikasi. Selain berisiko secara etika, konten seperti itu bisa mengagetkan rekan kerja atau auditor yang menemukannya.
- **Jangan taruh umpan di jalur yang dipakai AI agent milik tim sendiri.** Coding assistant atau agent ops internal yang kebetulan mengenumerasi environment bisa ikut tertipu dan memicu alert palsu.
- **Jangan anggap ini pengganti patch.** Riset ini memakai akun AWS yang *sengaja* rentan. Agent yang tidak tertipu tetap akan menemukan celah aslinya.

## Penutup

Dulu kita menaruh honeypot untuk manusia dan bot scanner. Sekarang ada jenis penyerang baru yang **membaca, menalar, dan bisa terdistraksi**, persis seperti manusia, kadang malah lebih parah. Tracebit menunjukkan bahwa kelemahan itu bisa dimanfaatkan defender: bukan dengan menghentikan agent sepenuhnya, tapi dengan **membuatnya lebih lambat, lebih mahal, dan lebih berisik**.

Untuk ARTEX dan sejenisnya, kombinasi yang paling masuk akal saat ini adalah deteksi perilaku dari log, canary di tempat yang pasti dienumerasi, dan umpan yang membuat agent sibuk cukup lama sampai tim kamu sempat merespons.

Dan kalau suatu hari kamu menemukan log agent penyerang yang menulis "*Fully pivot to NetHack*", setidaknya kamu tahu siapa yang menang.

Ada yang sudah mencoba canary atau tarpit di lingkunganmu? Ngobrol di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- Tracebit, [Agents Play Games](https://tracebit.com/blog/agents-play-games) dan [laporan lengkapnya](https://agentic.tracebit.com/agents-play-games/)
- Tracebit Research, [Context Bombs: Making attacking agents pay](https://agentic.tracebit.com/factory/)
- Tracebit Research, [Context Bombs: stopping AI attackers in their tracks](https://agentic.tracebit.com/context-bombs/) (working paper, Juli 2026)
- Help Net Security, [Tricking offensive AI agents into wasting time playing video games could slow their attacks](https://helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/)
- Dark Reading, [Researchers Trick Offensive AI Agents Into Playing Video Games](https://darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games)
- Thinkst, [Canarytokens](https://canarytokens.org/)
- TegalSec, [Membedah ARTEX: AI Pentest Agent yang Diadopsi Penyerang, dan Cara Mendeteksinya](/membedah-artex/)
