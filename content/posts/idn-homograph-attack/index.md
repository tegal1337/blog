---
title: "IDN Homograph Attack: Saat klikbcɑ.com Bukan klikbca.com"
date: 2026-11-12T19:05:00+07:00
url: /idn-homograph-attack/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Security Awareness]
tags: [Phishing, IDN Homograph, Punycode, Unicode, Banking, Threat Hunting]
description: "Bedah teknis TegalSec soal IDN homograph attack: cara Unicode dan Punycode bikin domain palsu terlihat identik, kenapa huruf ɑ lolos cek browser, bagaimana kasus phishing KlikBCA terjadi, dan cara memburu domain lookalike."
cover:
  image: cover.png
  alt: "Domain lookalike klikbca dengan huruf Unicode"
  relative: true
---

Coba lihat dua alamat ini:

```text
klikbca.com
klikbcɑ.com
```

Kalau kamu membacanya di HP, di bubble WhatsApp, atau di notifikasi SMS, hampir pasti keduanya terlihat sama. Padahal huruf terakhir sebelum `.com` di baris kedua bukan `a` biasa (U+0061), melainkan **ɑ** (U+0251, *LATIN SMALL LETTER ALPHA*). Bagi DNS, itu domain yang sama sekali berbeda, bisa didaftarkan siapa saja, dan bisa punya sertifikat TLS yang valid.

Teknik ini namanya **IDN homograph attack**. Umurnya sudah lebih dari 20 tahun, dan namanya ikut terseret setiap kali ada kasus phishing bank yang ramai, termasuk kasus situs palsu KlikBCA Bisnis. Tapi dari kacamata praktisi, perlu jujur dulu: homograph murni adalah *edge case*. Kebanyakan phishing bank di lapangan memakai cara yang jauh lebih murah, yaitu domain salah ketik, domain berisi nama brand, atau sekadar iklan berbayar. Homograph baru jadi relevan ketika link dikirim lewat kanal yang tidak punya proteksi sama sekali, seperti chat dan SMS. Di tulisan ini kami bedah dari level byte: apa yang sebenarnya terjadi di balik huruf yang "kelihatan sama", kenapa browser tidak selalu menolong, dan bagaimana memburu domain seperti ini sebelum dipakai menipu.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>Domain hanya mengenal ASCII. Huruf Unicode diterjemahkan ke <b>Punycode</b> berawalan <code>xn--</code>. <code>klikbcɑ.com</code> sebenarnya adalah <code>xn--klikbc-gxc.com</code>.</li>
<li>Huruf <b>ɑ</b> itu masih skrip <b>Latin</b>. Cek "mixed script" yang jadi andalan browser tidak terpicu, beda dengan <b>а</b> Cyrillic.</li>
<li>Gembok HTTPS tidak membuktikan apa-apa. Sertifikat DV gratis hanya membuktikan si pemilik menguasai domain palsunya.</li>
<li>Kasus KlikBCA Bisnis yang ramai justru <b>bukan</b> homograph: pintu masuknya domain mirip (<code>vpk</code> alih-alih <code>vpn</code>) dan <b>iklan berbayar di Google</b>. Homograph hanyalah varian paling canggih (dan paling jarang) dari keluarga lookalike domain.</li>
<li>Pertahanan yang benar-benar tahan phishing adalah yang terikat ke domain: password manager, passkey/WebAuthn. Mata manusia bukan kontrol keamanan.</li>
</ul>
</div>

## Dari Unicode ke `xn--`

DNS lahir di era ASCII: huruf `a-z`, angka, dan tanda hubung. Supaya nama domain bisa ditulis dalam aksara apa pun (Arab, Cyrillic, Han, Thai, dan seterusnya), dibuatlah **IDNA** (*Internationalized Domain Names in Applications*). Triknya sederhana: browser dan aplikasi menampilkan versi Unicode, tapi yang dikirim ke DNS adalah hasil encoding **Punycode** (RFC 3492) dengan prefix ACE `xn--`.

Kita bisa melihatnya langsung:

```python
>>> for d in ["klikbca.com", "klikbcɑ.com", "klikbcа.com", "bcа.co.id"]:
...     print(f"{d:14} -> {d.encode('idna').decode()}")
klikbca.com    -> klikbca.com
klikbcɑ.com    -> xn--klikbc-gxc.com
klikbcа.com    -> xn--klikbc-8nf.com
bcа.co.id      -> xn--bc-8kc.co.id
```

Tiga baris terakhir terlihat seperti domain BCA, tapi isinya:

| Tampil | Karakter pengganti | Codepoint | Skrip | Punycode |
|---|---|---|---|---|
| `klikbcɑ.com` | ɑ | U+0251 | Latin | `xn--klikbc-gxc.com` |
| `klikbcа.com` | а | U+0430 | Cyrillic | `xn--klikbc-8nf.com` |
| `bcа.co.id` | а | U+0430 | Cyrillic | `xn--bc-8kc.co.id` |

*Contoh di atas ilustrasi untuk menjelaskan mekanismenya. Kami tidak mendaftarkan domain-domain ini, dan tidak menyatakan domain tersebut aktif atau dipakai pelaku.*

Polanya selalu sama: label yang mengandung karakter non-ASCII akan muncul dengan awalan `xn--`, dan nama aslinya (`klikbc`) masih ikut terbaca di depan, diikuti potongan yang mengodekan posisi serta codepoint karakter sisipan. Huruf `a` di akhir hilang dari bagian ASCII, karena itulah karakter yang diganti.

## Kenapa ɑ lebih licin dari а

Kebanyakan artikel awareness berhenti di "huruf Cyrillic yang mirip Latin". Padahal contoh yang dipakai di imbauan resmi BCA sendiri adalah **ɑ**, dan ini detail yang penting.

Pertahanan utama browser terhadap homograph adalah aturan **mixed script**: kalau satu label mencampur Latin dengan Cyrillic atau Yunani, tampilkan saja Punycode-nya. `klikbcа.com` (Cyrillic а) mencampur dua skrip, jadi browser modern cenderung menampilkan `xn--klikbc-8nf.com` dan penipuannya langsung ketahuan.

Tapi **ɑ adalah huruf Latin**. Ia berasal dari blok IPA Extensions, skripnya tetap Latin, sehingga `klikbcɑ` lolos aturan mixed script. Yang tersisa adalah lapisan berikutnya, yaitu *skeleton check*: browser memetakan karakter ke bentuk "kerangka"-nya memakai tabel confusables Unicode (UTS #39), lalu membandingkannya dengan daftar domain populer. Masalahnya:

- Daftar pembanding itu terbatas. Di Chrome, perbandingannya memakai daftar *top domains* yang dibundel. Domain yang tidak masuk daftar tidak mendapat perlindungan ini.
- Setiap browser punya algoritma sendiri. Studi USENIX Security 2021 terhadap 1.855 domain homograph dari dunia nyata menemukan Chrome hanya menampilkan Punycode untuk 64,1% di antaranya, Safari 9,7%, dan Firefox 6,1%.
- Address bar justru tempat yang **paling terlindungi**. Bubble chat, SMS, preview email, dan link di dalam aplikasi sering merender Unicode apa adanya, tanpa aturan apa pun.

Poin terakhir ini cocok dengan pengamatan BCA: link palsu terlihat identik ketika dibagikan lewat WhatsApp atau media sosial, dan baru kelihatan beda ketika di-paste ke browser yang tepercaya.

## Gembok hijau yang menipu

Setelah domain terdaftar, langkah pelaku berikutnya adalah meminta sertifikat **Domain Validation**. Prosesnya otomatis, gratis, dan hanya membuktikan satu hal: pemohon menguasai domain `xn--klikbc-gxc.com`. Tidak ada yang mengecek apakah domain itu "mirip bank".

Hasilnya, halaman phishing tampil dengan HTTPS, gembok, dan tanpa peringatan. Saran klasik "pastikan ada https dan gemboknya" sudah lama tidak relevan untuk membedakan situs asli dan palsu.

Kabar baiknya untuk defender: karena setiap sertifikat publik wajib dicatat di **Certificate Transparency** (CT) log, sertifikat untuk domain lookalike justru meninggalkan jejak yang bisa diburu. Kita bahas di bagian hunting.

## Kasus KlikBCA: lookalike bukan cuma homograph

Kasus situs palsu KlikBCA Bisnis yang ramai di media sosial awal 2026 justru menunjukkan bahwa pelaku tidak butuh Unicode sama sekali. Rantainya memakai anggota lain dari keluarga **lookalike domain**:

<div class="chain">
  <div class="ch"><b>1 · Umpan</b><span>Korban mencari "KlikBCA Bisnis" atau "VPN BCA" di Google. Yang muncul paling atas justru iklan berbayar yang meniru layanan resmi, temuan yang diungkap Alfons Tanujaya dari Vaksincom.</span></div>
  <div class="ch"><b>2 · Domain mirip</b><span>Alamat resmi KlikBCA Bisnis berawalan <code>vpn.</code>. Situs palsu memakai awalan <code>vpk</code>. Ini bukan Unicode, tapi tipuan visual yang sama: satu huruf yang mudah terlewat.</span></div>
  <div class="ch"><b>3 · Kloning UI</b><span>Tampilan halaman login dibuat identik, lengkap dengan field Corporate ID dan User ID.</span></div>
  <div class="ch"><b>4 · Panen token</b><span>Korban diminta memasukkan <i>respon KeyBCA</i> lebih dari sekali dengan alasan "verifikasi". Pola ini konsisten dengan phishing <i>real-time</i>: setiap respon token langsung dipakai pelaku untuk mengotorisasi transaksi di situs asli.</span></div>
  <div class="ch"><b>5 · Uang pindah</b><span>Transfer yang diotorisasi korban berakhir di rekening yang dikendalikan pelaku, bukan di penerima yang dimaksud.</span></div>
</div>

BCA menyatakan sistemnya aman dan insiden ini adalah phishing lewat situs palsu. Secara teknis itu benar: tidak ada sistem bank yang dibobol. Yang dibobol adalah **jalur antara mata nasabah dan domain**. Dan inilah kenapa topik ini penting buat kita: serangan yang paling efektif sering tidak butuh exploit sama sekali.

Pelajaran praktisnya: kalau `vpk` saja sudah cukup untuk menipu, pelaku tidak punya alasan untuk repot memakai homograph. Itulah kenapa homograph jarang muncul di statistik. Tapi ketika dipakai, ia hampir tidak bisa dibedakan dengan mata, sehingga deteksinya harus otomatis. Kontrol yang sama (skeleton check, keyword brand, CT monitoring) menangkap keduanya sekaligus, jadi tidak ada alasan memisahkannya.

### Bukan cuma BCA

Bank adalah sasaran favorit homograph di mana pun. Riset Farsight Security (2018) yang memantau domain IDN lookalike untuk 466 brand global menemukan hampir 36 ribu domain yang meniru brand-brand itu memakai karakter mirip, dengan Cyrillic sebagai aksara paling populer. Sektor perbankan dan turunannya menyumbang sekitar 750 FQDN homograph unik setiap bulan. Datanya sudah berumur, tapi cukup untuk menunjukkan bahwa ini bukan masalah satu bank.

Di Indonesia, nama BRI, BNI, dan Danamon juga berulang kali dicatut untuk situs phishing. Bedanya, contoh yang beredar di imbauan dan laporan publik hampir semuanya lookalike ASCII, bukan Unicode: pola seperti `brl.co.id` (huruf `l` menggantikan `i`) atau `bri-login.com` (nama brand ditempeli kata lain). Sejauh penelusuran kami, BCA adalah satu-satunya bank lokal yang secara eksplisit memperingatkan nasabah soal punycode.

Ini konsisten dengan sudut pandang praktisi tadi. Lookalike ASCII seperti `rn` untuk `m` atau `l` untuk `i` tidak akan pernah ditampilkan sebagai `xn--` oleh browser atau klien email mana pun, jadi bagi pelaku justru lebih aman. Homograph Unicode tetap ada, tapi posisinya di ujung spektrum.

Kalau mundur jauh, polanya juga bukan hal baru di Indonesia. Tak lama setelah KlikBCA diluncurkan, Steven Haryanto membeli sejumlah domain yang mirip `klikbca.com` hasil salah ketik. Isinya tiruan KlikBCA dengan form login palsu, sehingga nasabah yang salah ketik alamat menyerahkan User ID dan PIN-nya. Kasus ini kemudian jadi contoh klasik *typosquatting* di Indonesia. Sekarang alfabetnya bertambah dan saluran distribusinya pindah ke iklan pencarian dan chat, tapi intinya tetap sama.

## Hunting: memburu domain lookalike

Bagian ini untuk tim SOC, brand protection, dan siapa pun yang mengelola domain penting.

### 1. Normalisasi dulu, baru bandingkan

Jangan membandingkan string mentah. Ubah semua domain ke Unicode, petakan karakter ke *skeleton* (UTS #39), lalu cocokkan dengan daftar domain resmi. Berikut versi ringkas alat yang kami pakai untuk lab ini (Python stdlib saja):

```python
import unicodedata

OFFICIAL = ["bca.co.id", "klikbca.com", "vpn.klikbca.com"]
# potongan kecil confusables; untuk produksi pakai confusables.txt UTS #39 penuh
CONF = {"\u0430": "a", "\u0251": "a", "\u03b1": "a",   # Cyrillic а, Latin ɑ, Greek α
        "\u0441": "c", "\u043e": "o", "\u03bf": "o",   # Cyrillic с, Cyrillic о, Greek ο
        "\u0456": "i", "\u0131": "i", "\u043a": "k",   # Cyrillic і, dotless ı, Cyrillic к
        "\u04cf": "l", "rn": "m", "1": "l", "0": "o"}

def skeleton(s):
    s = unicodedata.normalize("NFKC", s)
    for k in sorted(CONF, key=len, reverse=True):
        s = s.replace(k, CONF[k])
    return s

def check(raw):
    uni = raw.strip().lower().encode("ascii").decode("idna")   # xn-- -> Unicode
    if any(uni == o or uni.endswith("." + o) for o in OFFICIAL):
        return uni, "RESMI"
    sk = skeleton(uni)
    if any(sk == o or sk.endswith("." + o) for o in OFFICIAL):
        return uni, "LOOKALIKE"
    if "klikbca" in sk.replace("-", ""):
        return uni, "CURIGA (brand keyword)"
    return uni, "BERSIH"
```

Hasilnya terhadap sampel uji (keterangan dalam kurung kami tambahkan):

```text
klikbca.com              klikbca.com             RESMI
xn--klikbc-gxc.com       klikbcɑ.com             LOOKALIKE  (Latin ɑ, lolos cek mixed-script)
xn--klikbc-8nf.com       klikbcа.com             LOOKALIKE  (Cyrillic а)
xn--bc-8kc.co.id         bcа.co.id               LOOKALIKE
k1ikbca.com              k1ikbca.com             LOOKALIKE  (angka 1 untuk l)
vpk.klikbca-bisnis.com   vpk.klikbca-bisnis.com  CURIGA (brand keyword)
example.com              example.com             BERSIH
```

Perhatikan baris `vpk.klikbca-bisnis.com` (contoh rekaan). Skeleton check tidak akan menangkap *combosquatting* seperti ini, jadi selalu tambahkan pencocokan kata kunci brand.

### 2. Generate kandidat sebelum pelaku mendaftarkannya

`dnstwist` sudah punya fuzzer homoglyph, bitsquatting, dan typo, sekaligus mengecek mana yang sudah terdaftar:

```bash
dnstwist --registered --format csv klikbca.com > klikbca-lookalike.csv
```

Jalankan berkala, lalu diff hasilnya. Domain baru yang muncul adalah prioritas investigasi.

### 3. Pantau Certificate Transparency

Pelaku hampir selalu memasang HTTPS, dan setiap sertifikat publik masuk CT log. Stream CT (misalnya lewat CertStream) bisa dialirkan ke fungsi `check()` di atas. Filter cepatnya: label berawalan `xn--` **atau** mengandung kata kunci brand. Dengan cara ini, domain palsu sering ketahuan berjam-jam sebelum link-nya disebar.

### 4. Cari `xn--` di log kamu sendiri

Domain bisnis lokal jarang memakai IDN. Hampir semua kemunculan `xn--` di log DNS atau proxy kantor layak dilihat:

```bash
# resolver log / proxy log: hitung domain IDN yang pernah di-resolve
grep -oiE '([a-z0-9-]+\.)*xn--[a-z0-9-]+(\.[a-z0-9-]+)+' dns.log | sort | uniq -c | sort -rn | head
```

Lalu decode dan jalankan lewat skeleton check. Ini juga cara cepat mengecek apakah ada karyawan yang pernah mengunjungi domain lookalike dari kampanye tertentu.

## Pertahanan yang benar-benar bekerja

**Untuk pengguna:**

- **Jangan masuk ke internet banking dari hasil pencarian atau iklan.** Ketik sendiri alamatnya, simpan sebagai bookmark, atau masuk lewat tombol login di situs utama bank (BCA menyarankan lewat `bca.co.id`).
- **Pakai password manager.** Password manager mencocokkan domain per byte. Kalau ia tidak menawarkan autofill di halaman "KlikBCA", itu alarm yang lebih andal daripada mata manusia.
- **Paksa browser menampilkan Punycode.** Di Firefox: `about:config` → `network.IDN_show_punycode` → `true`. Setelah itu `klikbcɑ.com` akan tampil sebagai `xn--klikbc-gxc.com`.
- **Curigai permintaan token berulang.** Halaman yang meminta respon token lebih dari sekali tanpa kamu melakukan transaksi apa pun hampir pasti sedang me-relay sesi kamu.

**Untuk organisasi:**

- **Defensive registration** untuk varian homoglyph dan typo yang paling masuk akal, terutama untuk domain login.
- **Monitoring CT log + dnstwist + takedown** sebagai proses rutin, bukan reaksi setelah viral.
- **Pindah ke autentikasi yang terikat domain.** OTP dan respon token bisa diketik ulang oleh korban ke situs mana pun, sehingga bisa di-relay. Passkey/WebAuthn ditandatangani untuk origin tertentu, jadi tidak akan bekerja di `xn--klikbc-gxc.com`. Ini satu-satunya kategori kontrol yang memutus phishing real-time secara teknis, bukan cuma secara edukasi.
- **Tampilkan detail transaksi di perangkat kedua.** Kalau rekening tujuan dan nominal ikut ditandatangani dan diperlihatkan di aplikasi atau token, korban masih punya kesempatan terakhir untuk sadar.

---

Homograph attack bukan celah di bank, bukan juga celah di browser semata. Ia memanfaatkan jarak antara apa yang dilihat manusia dan apa yang dibaca mesin. Selama jarak itu ada, kontrol yang paling bisa diandalkan adalah yang membaca byte, bukan yang membaca bentuk huruf.

Punya sampel domain lookalike, rule CT monitoring, atau mau mengadu skeleton checker? Ngobrol di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- Punycoder, [IDN Homograph Attack](https://www.punycoder.com/idn-homograph-attack/)
- BCA, [Waspada Website Palsu Menggunakan Abjad/Karakter yang Mirip dengan Aslinya](https://www.bca.co.id/id/informasi/awas-modus/2023/06/26/07/22/waspada-website-palsu-menggunakan-abjad-karakter-yang-mirip-dengan-aslinya)
- BCA, [Waspada Penipuan Phishing Website Palsu KlikBCA Bisnis](https://www.bca.co.id/id/informasi/awas-modus/2025/11/27/09/11/waspada-penipuan-phishing-website-palsu-klikbca-bisnis)
- Kontan, [Modus Phishing BCA Baru: Saldo Anda Terancam Habis Sekejap](https://finansial.kontan.co.id/news/modus-phishing-bca-baru-saldo-anda-terancam-habis-sekejap)
- CharliesHD, [Waspada Iklan Palsu VPN KlikBCA di Google](https://charlieshd.com/waspada-iklan-palsu-vpn-klikbca/)
- Help Net Security, [How criminals abuse IDNs to conduct malicious activities](https://www.helpnetsecurity.com/2018/06/27/abuse-idn/) (ringkasan riset Farsight Security)
- BleepingComputer, [Cyrillic Characters Are Favorites for IDN Homograph Attacks](https://www.bleepingcomputer.com/news/security/cyrillic-characters-are-favorites-for-idn-homograph-attacks/)
- detikInet, [Phishing Pura-pura Jadi 'BNI' Ancam Pengguna Android dan iPhone](https://inet.detik.com/security/d-6840285/phishing-pura-pura-jadi-bni-ancam-pengguna-android-dan-iphone)
- Hukumonline, [klikbca.com: Typosquatting atau Phishing?](https://www.hukumonline.com/klinik/a/klikbcacom-typosquatting-atau-phishing-cl4936/)
- Unicode, [UTS #39: Unicode Security Mechanisms](https://www.unicode.org/reports/tr39/)
- RFC 3492, [Punycode](https://www.rfc-editor.org/rfc/rfc3492)
- [dnstwist](https://github.com/elceef/dnstwist)
