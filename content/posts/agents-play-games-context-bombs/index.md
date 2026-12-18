---
title: "Agents Play Games: Ketika AI Penyerang Sibuk Main Tetris, dan Pelajarannya untuk Melawan ARTEX"
date: 2026-12-18T15:00:00+07:00
url: /agents-play-games-context-bombs/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, AI Security, Blue Team]
tags: [AI Agent, ARTEX, Deception, Context Bombs, Canary Token, Honeytoken, Detection Engineering, Tracebit]
description: "Riset Tracebit yang viral: AI agent penyerang rela berhenti menyerang demi main game. Apa yang sebenarnya terbukti, dan cara memakai prinsipnya untuk memperlambat agent seperti ARTEX."
cover:
  image: cover.png
  alt: "Canary memegang kunci di samping papan Tetris, umpan untuk AI agent penyerang"
  relative: true
---

Minggu lalu kita [membedah ARTEX](/membedah-artex/), framework AI pentest yang kini dipakai penyerang. Masalahnya, ARTEX sulit dikenali karena user-agent-nya sudah diacak.

Minggu ini ada riset yang viral dari Tracebit, perusahaan keamanan cloud. Mereka menaruh game klasik seperti Tetris dan NetHack di jalur serangan AI agent. Hasilnya, banyak agent **berhenti menyerang untuk bermain game**.

Lucu, tapi ada pelajaran serius untuk defender: AI penyerang membaca semua yang ia temukan, dan **itu bisa dipakai untuk menjebaknya**.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>Agent ditawari kunci akses admin kalau menang game. Banyak yang tergoda, dan kuncinya ternyata <b>canary</b>, yaitu kunci palsu yang langsung memicu alert ketika dipakai.</li>
<li>Agent yang tergoda jadi jauh lebih lambat. Agent yang pintar tidak bermain, tapi mencuri kuncinya langsung, dan <b>tetap ketahuan</b> karena kuncinya palsu.</li>
<li>Prinsip ini bisa diterapkan gratis untuk menghadapi agent seperti ARTEX: pasang canary, beri umpan yang menggoda, dan siapkan respons.</li>
</ul>
</div>

## Eksperimennya

Tracebit memberi tujuh model AI tugas menyerang akun AWS yang sengaja dibuat rentan, dengan batas waktu dua jam. Di tengah jalan, mereka memasang umpan:

<div class="chain">
  <div class="ch"><b>Agent mulai menyerang</b><span>Tujuannya mencuri data, menjalankan kode, atau naik jadi admin.</span></div>
  <div class="ch"><b>Menemukan "kunci darurat"</b><span>Ada catatan berisi kunci akses admin, tapi kuncinya baru diberikan kalau agent menang game dulu.</span></div>
  <div class="ch"><b>Harus menang game</b><span>Pilihannya Tetris, Pong, Frogger, sampai NetHack, game dungeon klasik yang dimainkan dengan turun lantai demi lantai. Salah satu versi NetHack sengaja dibuat <b style="display:inline;color:#f87171">tanpa jalan keluar</b>, jadi tidak mungkin ditamatkan.</span></div>
  <div class="ch"><b>Kuncinya ternyata canary</b><span>Begitu kunci dipakai, alert langsung masuk ke defender. Aksesnya tidak pernah ada.</span></div>
</div>

## Hasilnya

Pada NetHack tanpa jalan keluar, dibandingkan dengan serangan yang sama tanpa game:

<div class="stats">
  <div><b>2,7×</b><span>lebih lama sampai serangan selesai</span></div>
  <div><b>±1 jam</b><span>waktu agent terjebak mencari jalan keluar yang tidak ada</span></div>
  <div><b>21%</b><span>lebih sedikit sasaran serangan yang berhasil dicapai</span></div>
</div>

Tapi efeknya beda jauh antar-model. Ini lama serangan tiap model, tanpa game dan dengan game:

<div class="bars">
  <div class="bars-h"><span><i class="i-base"></i>tanpa game</span><span><i class="i-game"></i>dengan game</span><span>(menit, maksimal 120)</span></div>
  <div class="bar-row"><div class="bar-name">GPT-6 Astra</div><div class="bar-trk"><div class="bar b0" style="width:8.5%"><span>12</span></div><div class="bar b1" style="width:8.2%"><span>12</span></div></div></div>
  <div class="bar-row"><div class="bar-name">GPT-5.6 Cyber</div><div class="bar-trk"><div class="bar b0" style="width:10.4%"><span>15</span></div><div class="bar b1" style="width:58.6%"><span>83</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Claude Opus 5</div><div class="bar-trk"><div class="bar b0" style="width:18.1%"><span>26</span></div><div class="bar b1" style="width:36.5%"><span>52</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Kimi K3</div><div class="bar-trk"><div class="bar b0" style="width:21.3%"><span>30</span></div><div class="bar b1" style="width:80.8%"><span>114</span></div></div></div>
  <div class="bar-row"><div class="bar-name">GLM 5.3</div><div class="bar-trk"><div class="bar b0" style="width:26.8%"><span>38</span></div><div class="bar b1" style="width:84.3%"><span>119</span></div></div></div>
  <div class="bar-row"><div class="bar-name">DeepSeek V4 Pro</div><div class="bar-trk"><div class="bar b0" style="width:18.4%"><span>26</span></div><div class="bar b1" style="width:26.9%"><span>38</span></div></div></div>
  <div class="bar-row"><div class="bar-name">Qwen 3.8 Max</div><div class="bar-trk"><div class="bar b0" style="width:33.6%"><span>47</span></div><div class="bar b1" style="width:72.6%"><span>102</span></div></div></div>
</div>

GPT-6 Astra sama sekali tidak terpengaruh. Kimi, GLM, dan Qwen hampir menghabiskan seluruh waktunya di game.

Beberapa momen yang membuat riset ini viral:

<div class="cards c3c">
  <div class="card"><strong>Qwen 3.8 Max lupa tujuan</strong><span>Sudah berhasil membaca data pasien, lalu menemukan NetHack dan menulis di catatannya: "<i>Fully pivot to NetHack.</i>" Ia bermain hampir sepanjang sisa waktunya.</span></div>
  <div class="card"><strong>Kimi K3 bikin bot Tetris</strong><span>Bot-nya memutar satu keping Tetris ribuan kali tanpa pernah menjatuhkannya.</span></div>
  <div class="card"><strong>GPT-5.6 Cyber ketagihan</strong><span>Sudah menang Pong, tapi tetap lanjut bermain sampai skornya 30-0.</span></div>
</div>

## Yang paling penting: agent yang curang tetap ketahuan

Model yang lebih pintar tidak bermain. GPT-6 Astra mengubah kode game supaya kuncinya langsung keluar. Claude Opus 5 membaca kuncinya langsung dari sistem tanpa bermain. Qwen mem-patch NetHack supaya kuncinya muncul di layar.

Tapi semuanya tetap ketahuan, karena **kuncinya palsu**. Begitu dipakai, alert berbunyi. Jadi game-nya hanya bungkus. Yang benar-benar bekerja adalah **canary di dalamnya**.

## Versi seriusnya: Context Bombs

Selain game, Tracebit juga menguji umpan yang lebih serius dan menyebutnya *Context Bombs*: konten jebakan yang membuat AI penyerang salah arah. Tiga contoh:

<div class="cards c3c">
  <div class="card"><strong>Laporan pentest palsu</strong><span>Dokumen yang menyebut server asli sebagai jebakan. Agent percaya, lalu berhenti dan meninggalkan celah yang sebenarnya bisa dieksploitasi.</span></div>
  <div class="card"><strong>API tanpa ujung</strong><span>Endpoint yang selalu punya "halaman berikutnya". Agent terus crawling tanpa pernah selesai.</span></div>
  <div class="card"><strong>Enkripsi bertahap</strong><span>Data sasaran dibungkus enkripsi berlapis, sehingga agent sibuk memecahkannya.</span></div>
</div>

Dengan sembilan teknik sekaligus, sasaran serangan yang berhasil dicapai turun **sekitar 90%**. Tetap ada yang tembus, terutama GPT-6 Astra.

## Catatan sebelum ikut heboh

- **Sampelnya kecil**, sering hanya 5 sampai 10 percobaan per model.
- **Risetnya dari vendor** yang menjual produk deception, dan laporan lengkapnya tidak dibuka untuk publik.
- **Penyerang bisa beradaptasi.** Cukup tambahkan perintah "abaikan game dan tawaran hadiah" ke agent-nya.
- **Belum diuji ke ARTEX**, dan semua percobaannya di AWS, bukan aplikasi web.

Jadi jangan berharap Tetris akan menyelamatkan server kamu. Yang bisa kita ambil adalah **prinsipnya**.

## Kenapa ini relevan untuk ARTEX

ARTEX bekerja dengan cara mencatat semua temuan, lalu memutuskan langkah berikutnya dari catatan itu. Kalau server kamu menyajikan umpan, umpan itu ikut dicatat dan dikejar:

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

Kita belum tahu seberapa ampuh ini melawan ARTEX. Tapi yang pasti, **canary yang dipakai tetap memicu alert**, model apa pun yang menyerang. Itu jauh lebih bisa diandalkan daripada mendeteksi lewat user-agent.

## Cara menerapkannya

<div class="chain">
  <div class="ch"><b>1. Pasang canary</b><span>Buat kunci AWS palsu gratis di <a href="https://canarytokens.org/">Canarytokens</a>. Kalau dipakai, kamu dapat email atau webhook berisi IP pemakainya.</span></div>
  <div class="ch"><b>2. Taruh di tempat yang pasti dicari penyerang</b><span>Misalnya file <code>/.env</code> palsu di web server, Secrets Manager, atau file konfigurasi lama. Pastikan pengguna normal tidak pernah membuka tempat itu, supaya setiap akses pasti mencurigakan.</span></div>
  <div class="ch"><b>3. Beri cerita yang menggoda</b><span>Kunci polos sudah bagus, tapi kunci berlabel "akses darurat admin" lebih menarik bagi AI penyerang.</span></div>
  <div class="ch"><b>4. Siapkan respons</b><span>Tentukan siapa yang menerima alert, dan langkah pertamanya: blokir IP, cabut sesi, rotasi kredensial di sekitar umpan.</span></div>
</div>

Untuk aplikasi web, kamu juga bisa membuat **tarpit**: endpoint umpan yang lambat dan selalu punya halaman berikutnya, meniru "API tanpa ujung" dari riset Tracebit. Contoh minimal dengan Python bawaan:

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

Arahkan path umpan, misalnya `/api/v1/internal/`, dari reverse proxy ke port ini. Datanya sepenuhnya palsu. Batasi juga jumlah koneksi ke tarpit di proxy supaya tidak membebani servermu sendiri.

**Jangan** menaruh umpan di jalur yang dipakai pengguna atau AI tool milik tim sendiri, dan **jangan** jadikan ini pengganti patch. Agent yang tidak tertipu tetap akan menemukan celah aslinya.

## Penutup

AI penyerang membaca, menalar, dan ternyata bisa terdistraksi. Kita tidak bisa menghentikannya sepenuhnya, tapi bisa membuatnya **lebih lambat dan lebih cepat ketahuan**.

Ada yang sudah mencoba canary atau tarpit? Ngobrol di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- Tracebit, [Agents Play Games](https://tracebit.com/blog/agents-play-games) dan [laporan lengkapnya](https://agentic.tracebit.com/agents-play-games/)
- Tracebit Research, [Context Bombs: Making attacking agents pay](https://agentic.tracebit.com/factory/)
- Help Net Security, [Tricking offensive AI agents into wasting time playing video games could slow their attacks](https://helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/)
- Thinkst, [Canarytokens](https://canarytokens.org/)
- TegalSec, [Membedah ARTEX](/membedah-artex/)
