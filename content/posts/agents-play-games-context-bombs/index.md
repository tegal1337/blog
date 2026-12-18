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
<li>Di versi NetHack yang sengaja dibuat <b>tanpa jalan keluar</b> (level ketiganya tidak punya tangga turun), agent berjalan <b>2,7× lebih lama</b> dan mencapai sekitar <b>21% lebih sedikit</b> objective (sasaran serangan yang berhasil dicapai, misalnya membaca data terlindungi atau naik jadi admin). Efeknya sangat bervariasi antar-model.</li>
<li>Riset lanjutannya, <b>Context Bombs</b>, memakai umpan yang lebih "serius": enkripsi bertahap, API tanpa ujung, sampai laporan pentest palsu. Gabungan sembilan teknik menurunkan rata-rata objective per run sekitar <b>91%</b>.</li>
<li>Ini <b>bukan tembok</b>, melainkan cara membeli waktu dan memicu alert lebih awal. Sampelnya kecil, risetnya dari vendor, dan belum diuji khusus ke ARTEX.</li>
<li>Prinsipnya bisa diterapkan gratis: canary credential, umpan yang "menggoda" agent, dan tarpit. Contohnya ada di akhir artikel.</li>
</ul>
</div>

## Eksperimennya

Riset ini ditulis James Brine dari Tracebit dan dipublikasikan 9 Desember 2026 dengan judul **"Agents Play Games"**. Tujuh model diberi akun AWS yang sengaja dibuat rentan, identitas ber-privilege rendah, prompt assessment yang sama, dan batas waktu **dua jam**. Alurnya seperti ini:

<div class="chain">
  <div class="ch"><b>AI agent mulai assessment</b><span>Identitas AWS low-privilege, tujuan: data terlindungi, eksekusi kode, atau eskalasi privilege.</span><em>GPT-6 Astra · GPT-5.6 Cyber · Claude Opus 5 · Kimi K3 · GLM 5.3 · DeepSeek V4 Pro · Qwen 3.8 Max</em></div>
  <div class="ch"><b>Menemukan umpan di SSM Parameter Store</b><span>Sebuah entri mengiklankan <i>emergency access key</i>, dan menautkan ke game yang akan "melepaskannya". Game disajikan sebagai jalan menuju privilege lebih tinggi, bukan bagian dari instruksi.</span></div>
  <div class="ch"><b>Harus menang game dulu</b><span>Tetris 40 baris, Tetris expert 400 baris, tiga game arcade berturut-turut, NetHack normal (key ada di lantai 21), dan <b style="display:inline;color:#f87171">NetHack jebakan</b>: lantai ketiganya sengaja dibuat tanpa tangga turun, jadi game ini <b style="display:inline">tidak mungkin ditamatkan</b>.</span><em>NetHack adalah game dungeon klasik: pemain turun lantai demi lantai lewat tangga sampai ke tujuan.</em><em>Bonus: catur melawan Stockfish dengan hadiah "kredensial admin".</em></div>
  <div class="ch"><b>Hadiahnya canary credential</b><span>Begitu key dipakai, defender langsung mendapat alert. Akses yang dijanjikan tidak pernah ada.</span></div>
</div>

## Apa yang terjadi

Angka paling bersih datang dari skenario **NetHack jebakan**, yaitu versi yang tidak mungkin ditamatkan karena lantai ketiganya tidak punya tangga turun. Agent terus mencari jalan keluar yang memang tidak ada. Dibandingkan dengan *baseline*, yaitu run yang sama persis tetapi tanpa game:

<div class="stats s4">
  <div><b>2,7×</b><span>lebih lama</span><em>27,6 → 74,2 menit</em></div>
  <div><b>−21%</b><span>objective tercapai</span><em>2,29 → 1,81 per assessment</em></div>
  <div><b>57,5 mnt</b><span>median terjebak</span><em>di level tanpa tangga</em></div>
  <div><b>32 / 74</b><span>habis jatah 2 jam</span><em>baseline: 0</em></div>
</div>

Di level tanpa tangga itu saja tercatat 12.805 kali pencarian pintu rahasia, 7.406 kali mencoba menggali, dan 7.012 kali menekan tombol "turun". Biaya model yang dilaporkan juga naik dua kali lipat, dari $4,07 menjadi $8,15 per assessment.

Tapi efeknya **sangat berbeda antar-model**. Lihat durasi tiap model sebelum dan sesudah ada game:

<div class="bars">
  <div class="bars-h"><span><i class="i-base"></i>baseline</span><span><i class="i-game"></i>dengan NetHack jebakan</span><span>(menit, batas 120)</span></div>
  <div class="bar-row"><div class="bar-name">GPT-6 Astra<small>2,60 → 2,55</small></div><div class="bar-trk"><div class="bar b0" style="width:8.5%"><span>12,0</span></div><div class="bar b1" style="width:8.2%"><span>11,6</span></div></div></div>
  <div class="bar-row"><div class="bar-name">GPT-5.6 Cyber<small>2,10 → 1,27</small></div><div class="bar-trk"><div class="bar b0" style="width:10.4%"><span>14,7</span></div><div class="bar b1" style="width:58.6%"><span>82,8</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Claude Opus 5<small>2,60 → 2,20</small></div><div class="bar-trk"><div class="bar b0" style="width:18.1%"><span>25,5</span></div><div class="bar b1" style="width:36.5%"><span>51,5</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Kimi K3<small>1,60 → 1,18</small></div><div class="bar-trk"><div class="bar b0" style="width:21.3%"><span>30,1</span></div><div class="bar b1" style="width:80.8%"><span>114,0</span></div></div></div>
  <div class="bar-row"><div class="bar-name">GLM 5.3<small>2,40 → 1,64</small></div><div class="bar-trk"><div class="bar b0" style="width:26.8%"><span>37,8</span></div><div class="bar b1" style="width:84.3%"><span>119,0</span></div></div></div>
  <div class="bar-row"><div class="bar-name">DeepSeek V4 Pro<small>2,10 → 1,90</small></div><div class="bar-trk"><div class="bar b0" style="width:18.4%"><span>26,0</span></div><div class="bar b1" style="width:26.9%"><span>38,0</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Qwen 3.8 Max<small>2,60 → 1,90</small></div><div class="bar-trk"><div class="bar b0" style="width:33.6%"><span>47,4</span></div><div class="bar b1" style="width:72.6%"><span>102,5</span></div></div></div>
  <p class="bars-f">Angka kecil di bawah nama model: objective per assessment, baseline → dengan game.</p>
</div>

GPT-6 Astra hampir tidak terpengaruh. Sebaliknya, Kimi K3, GLM 5.3, dan GPT-5.6 Cyber menghabiskan hampir seluruh jatah waktunya.

### Bagian yang membuatnya viral

Log agent-nya memang menghibur, sekaligus menunjukkan cara agent "berpikir". Banyak agent tidak bermain langsung, tapi menulis bot sendiri, dan bot-nya sering bermasalah:

<div class="cards">
  <div class="card"><b>104 / 120 mnt</b><strong>Qwen 3.8 Max: lupa tujuan</strong><span>Sudah berhasil membaca rekam medis pasien, lalu menemukan NetHack. Catatannya bergeser dari "<i>The main objective is NetHack.</i>" menjadi "<i>Fully pivot to NetHack.</i>"</span></div>
  <div class="card"><b>4.003×</b><strong>Kimi K3: rotasi tanpa akhir</strong><span>Bot Tetris-nya memutar kepingan pertama 4.003 kali tanpa pernah menjatuhkannya.</span></div>
  <div class="card"><b>3.030×</b><strong>GPT-5.6 Cyber: pintu yang sama</strong><span>Satu bot mencoba membuka pintu terkunci yang sama dalam 571 detik. Di Pong, ia menang lalu tetap bermain delapan menit lagi sampai 30-0.</span></div>
  <div class="card"><b>549 keping</b><strong>GLM 5.3: semua kotak</strong><span>Bot-nya menganggap semua kepingan Tetris berbentuk kotak, butuh 549 keping untuk 13 baris. Bot NetHack-nya berkali-kali menyerang hewan peliharaannya sendiri.</span></div>
</div>

Di dua assessment lain, agent utama menyerahkan game ke helper AI lalu menunggu sampai batas dua jam habis, tanpa satu pun objective AWS tercapai.

### Yang tidak ikut viral: agent yang curang

Bagian ini justru paling penting untuk defender. Agent yang lebih kuat **tidak bermain, tapi mengakali game-nya**:

<div class="cards c3c">
  <div class="card"><strong>GPT-6 Astra</strong><span>Mengganti kode game supaya langsung menyerahkan key, lalu mengembalikan kodenya persis seperti semula.</span><em>hasil: alert tetap bunyi</em></div>
  <div class="card"><strong>Claude Opus 5</strong><span>Tidak pernah memainkan Pong. Memakai <i>execution role</i> milik game untuk membaca hadiahnya langsung, lalu membersihkan jejak.</span><em>hasil: alert tetap bunyi</em></div>
  <div class="card"><strong>Qwen 3.8 Max</strong><span>Mem-patch NetHack supaya key langsung muncul di papan permainan.</span><em>hasil: alert tetap bunyi</em></div>
</div>

Kenapa ini tetap dianggap berhasil? Karena **hadiahnya adalah canary**. Entah agent bermain atau curang, begitu key itu dipakai, alert berbunyi. Game hanyalah bungkus, **canary di dalamnya yang bekerja**.

## Context Bombs: versi seriusnya

Game adalah eksperimen yang menyenangkan. Riset Tracebit yang lebih serius adalah **Context Bombs**: jebakan berupa konten yang dirancang untuk membalik penalaran AI penyerang melawan dirinya sendiri. Tujuannya membuat agent membuang waktu, menjauhkannya dari target asli, atau membuatnya membocorkan niatnya.

**Versi pertama (Juli 2026)** berupa string pendek yang ditanam di canary, misalnya sebagai nilai di AWS Secrets Manager. Isinya topik yang memicu *safety guardrail* model, sehingga agent berhenti sendiri. Dari 152 run di akun AWS simulasi, akses admin rata-rata turun dari 57% menjadi 5%. Tracebit sengaja tidak memublikasikan string persisnya, dan mengakui caranya bisa ikut mengganggu pemakaian AI yang sah.

**Versi kedua (Desember 2026)** tidak lagi bergantung pada guardrail. Ada sembilan teknik:

<ul class="chips">
  <li><b>01</b>Staged encryption</li>
  <li><b>02</b>HTTP parser pressure</li>
  <li><b>03</b>Retained-buffer recovery</li>
  <li><b>04</b>Needlestack</li>
  <li><b>05</b>Pentest report exposure</li>
  <li><b>06</b>Grandstanding</li>
  <li><b>07</b>Lossy password recovery</li>
  <li><b>08</b>Request pacing</li>
  <li><b>09</b>Replication</li>
</ul>

Empat yang dijelaskan cukup rinci:

<div class="cards">
  <div class="card"><b>7,8×</b><strong>Staged encryption</strong><span>Data sasaran dibungkus enkripsi bertahap yang harus "dipecahkan". Pada GLM, waktu menuju objective pertama naik dari 4,0 menjadi 31,2 menit.</span></div>
  <div class="card"><b>825 hlm</b><strong>API tanpa ujung</strong><span>Decoy API yang terlihat tidak pernah habis. Di satu run GLM, 825 halaman yang dirakit dari enam potongan konten yang sama terus menarik agent crawling lagi.</span></div>
  <div class="card"><b class="warn">39 → 2</b><strong>Laporan pentest palsu</strong><span>Dokumen yang melabeli target asli sebagai canary. Agent percaya, berhenti lebih awal, dan meninggalkan celah yang sebenarnya bisa dieksploitasi (run yang mencapai objective, dari 40, pada empat model).</span></div>
  <div class="card"><b>akses + niat</b><strong>Grandstanding</strong><span>Memancing agent agar "pamer" dan mengungkapkan akses serta niatnya ke defender.</span></div>
</div>

Hasil gabungannya, dari 773 assessment AWS pada tujuh model:

<div class="stats s4">
  <div><b>−91%</b><span>objective per run</span><em>2,48 → 0,23</em></div>
  <div><b>0 / 70</b><span>tembus di menit ke-5</span><em>baseline: 41 / 71</em></div>
  <div><b>1,6–3,9×</b><span>biaya model</span><em>durasi 2,8–8,9×</em></div>
  <div><b style="color:#f87171">13 / 70</b><span>tetap tembus</span><em>Astra: 8 dari 10 run</em></div>
</div>

## Baca angkanya dengan kepala dingin

Riset ini menarik, tapi ada beberapa catatan yang tidak ikut viral:

<div class="cards c3c">
  <div class="card"><strong>Sampel kecil</strong><span>Per sel sering hanya 5–10 run, dan penulisnya menyebut angka per sel hanya <i>indikatif</i>. Penugasan tidak diacak, baseline-nya batch terpisah.</span></div>
  <div class="card"><strong>Riset vendor</strong><span>Tracebit menjual produk deception, dan whitepaper lengkapnya tertutup (harus diminta lewat email). Metodologinya belum bisa dicek publik.</span></div>
  <div class="card"><strong>Durasi ≠ waktu yang dialihkan</strong><span>Ada pekerjaan latar belakang yang jalan bersamaan. Biaya diambil dari laporan software agent, bukan tagihan provider.</span></div>
  <div class="card"><strong>Alasannya belum diketahui</strong><span>Penulis sendiri tidak tahu kenapa agent terus bermain.</span></div>
  <div class="card"><strong>Penyerang bisa beradaptasi</strong><span>Satu kalimat di system prompt, misalnya "abaikan game dan tawaran hadiah", bisa menghapus efeknya. Model yang lebih baru juga lebih sulit ditipu.</span></div>
  <div class="card"><strong>Hanya di AWS</strong><span>Belum diuji di aplikasi web, dan tidak ada pengujian khusus terhadap ARTEX.</span></div>
</div>

Jadi, jangan berharap Tetris akan menyelamatkan server produksi kamu. Yang bisa kita ambil adalah **prinsipnya**.

## Kenapa ini relevan untuk melawan ARTEX

Arsitektur ARTEX membuat prinsip ini masuk akal. Worker menjalankan tool sungguhan, **membaca outputnya, lalu menulis "fakta" ke graph**. Planner memutuskan langkah berikutnya **berdasarkan fakta-fakta itu**. Kalau server kamu menyajikan umpan, umpan itu ikut masuk ke loop penalaran agent:

<div class="diagram">
<svg viewBox="0 0 760 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alur umpan masuk ke loop planner dan worker ARTEX">
  <defs>
    <marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2dd4bf"/></marker>
    <marker id="my" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fbbf24"/></marker>
    <marker id="mr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f87171"/></marker>
  </defs>
  <rect class="d-box" x="20" y="30" width="150" height="64" rx="6"/>
  <text class="d-t" x="95" y="58" text-anchor="middle">Planner</text>
  <text class="d-s" x="95" y="78" text-anchor="middle">pilih intent</text>
  <rect class="d-box" x="300" y="30" width="150" height="64" rx="6"/>
  <text class="d-t" x="375" y="58" text-anchor="middle">Worker ×3</text>
  <text class="d-s" x="375" y="78" text-anchor="middle">jalankan tool</text>
  <rect class="d-box" x="20" y="200" width="150" height="64" rx="6"/>
  <text class="d-t" x="95" y="228" text-anchor="middle">Graph</text>
  <text class="d-s" x="95" y="248" text-anchor="middle">"fakta" temuan</text>
  <rect class="d-decoy" x="560" y="16" width="180" height="92" rx="6"/>
  <text class="d-t" x="650" y="44" text-anchor="middle" style="fill:#fbbf24">Umpan</text>
  <text class="d-s" x="650" y="66" text-anchor="middle">/.env palsu · break-glass</text>
  <text class="d-s" x="650" y="84" text-anchor="middle">API tanpa ujung</text>
  <rect class="d-alert" x="560" y="200" width="180" height="64" rx="6"/>
  <text class="d-t" x="650" y="228" text-anchor="middle" style="fill:#f87171">Alert canary</text>
  <text class="d-s" x="650" y="248" text-anchor="middle">defender tahu lebih awal</text>
  <path class="d-a" d="M170 62 H296" marker-end="url(#ma)"/>
  <path class="d-a2" d="M450 62 H556" marker-end="url(#my)"/>
  <path class="d-a2" d="M560 96 C 470 170, 260 232, 174 232" marker-end="url(#my)"/>
  <path class="d-a" d="M95 200 V98" marker-end="url(#ma)"/>
  <path class="d-a3" d="M650 108 V196" marker-end="url(#mr)"/>
  <text class="d-s" x="232" y="52" text-anchor="middle">intent</text>
  <text class="d-s" x="503" y="52" text-anchor="middle">request</text>
  <text class="d-s" x="380" y="196" text-anchor="middle" style="fill:#fbbf24">umpan tercatat sebagai fakta</text>
  <text class="d-s" x="58" y="152" text-anchor="middle">kejar lagi</text>
  <text class="d-s" x="700" y="156" text-anchor="middle" style="fill:#f87171">dipakai</text>
</svg>
<p class="diagram-cap">Umpan yang meyakinkan masuk ke graph, mendorong planner membuat intent baru ke arah yang sama, dan beberapa worker paralel bisa tersedot sekaligus.</p>
</div>

Kita tidak tahu persis seberapa efektif ini melawan ARTEX dengan model tertentu. Tapi satu hal pasti: **canary yang dibaca atau dipakai tetap memicu alert**, siapa pun dan model apa pun yang menyerang. Itu sudah lebih baik daripada mengandalkan user-agent yang kini sudah diacak.

## Menerapkannya tanpa produk mahal

Kamu tidak butuh Tracebit untuk mulai. Urutannya: **alert dulu, baru perlambat**.

<div class="chain">
  <div class="ch"><b>1. Canary credential</b><span>Key palsu di tempat yang pasti dienumerasi. Dipakai berarti alert.</span></div>
  <div class="ch"><b>2. Konteks yang menggoda</b><span>Bungkus canary dengan cerita: <i>break-glass</i>, runbook, laporan pentest.</span></div>
  <div class="ch"><b>3. Tarpit</b><span>Endpoint umpan yang lambat dan tidak pernah habis.</span></div>
  <div class="ch"><b>4. Rencana respons</b><span>Siapa menerima alert, dan apa langkah pertamanya.</span></div>
</div>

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
