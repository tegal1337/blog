---
title: "Membedah Keamanan QRIS dari Sisi Praktisi: MPM, CPM, dan Mitos \"Scan QRIS Langsung Kena Hack\""
date: 2026-10-19T09:30:00+07:00
url: /keamanan-qris-mpm-cpm/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Security Awareness]
tags: [QRIS, Payment Security, EMV, Mobile Pentest, Android Pentest, Scamming]
description: "Bedah teknis QRIS MPM dan CPM dari kacamata pentester: isi payload byte demi byte, kenapa klaim scan QRIS bisa meretas HP itu menyesatkan, ancaman yang benar-benar terjadi, temuan dari pentest QRIS CPM, dan checklist pengujiannya."
cover:
  image: cover.png
  alt: "Payload QRIS yang diurai menjadi tag TLV"
  relative: true
---

Beberapa waktu lalu beredar video yang "mendemokan" bahwa memindai QRIS bisa membuat data di HP dicuri. Narasinya meyakinkan, penyampainya mengaku praktisi, dan videonya menyebar luas. Cek Fakta Tempo kemudian menilai video itu [**menyesatkan**](https://www.tempo.co/cekfakta/menyesatkan-video-modus-pencurian-data-dengan-qris--1171497).

Video seperti itu bikin orang takut pada hal yang salah, sementara ancaman QRIS yang betul-betul terjadi justru jarang dibahas dengan benar. Jadi di tulisan ini kita bedah QRIS seperti biasa kami membedah target: lihat isi payload-nya, pahami siapa yang memegang kendali, lalu cari di mana sebenarnya celahnya. Sebagian isi tulisan ini juga berangkat dari pengalaman kami melakukan pentest fitur QRIS di aplikasi mobile banking.

<div class="callout">
<p class="callout-h">tl;dr</p>
<ul>
<li>QRIS itu <b>teks terstruktur</b> (TLV), bukan program. Aplikasi pembayaran hanya membacanya sebagai data, lalu menampilkan konfirmasi pembayaran. Tidak ada kode yang dieksekusi.</li>
<li>QRIS MPM hanya dilindungi <b>CRC-16</b>, yaitu checksum dan bukan tanda tangan. Siapa pun bisa membuat string QRIS yang valid. Keamanannya ada di sisi server: uang mengalir ke akun merchant yang terdaftar.</li>
<li>Ancaman nyata QRIS hampir semuanya <b>rekayasa sosial dan fisik</b>: stiker QRIS ditimpa, modus "refund" pakai QRIS Transfer, bukti bayar palsu. Bukan "HP diretas lewat kamera".</li>
<li>QRIS CPM (QR yang kita tunjukkan ke kasir) adalah payload EMV berisi token pembayaran. Di pentest, kami menemukan payload seperti ini bisa membawa <b>data pribadi pengguna</b> yang terbaca hanya dengan men-decode screenshot.</li>
</ul>
</div>

## Dua mode QRIS: siapa yang menunjukkan QR

Bank Indonesia membagi QRIS menjadi dua model:

| Mode | Siapa yang menampilkan QR | Arah | Contoh pemakaian |
|---|---|---|---|
| **MPM** (Merchant Presented Mode) | Merchant | *Push*: pembeli yang memindai dan mengirim uang | Stiker di warung (statis), QR di layar kasir dengan nominal (dinamis) |
| **CPM** (Customer/Consumer Presented Mode) | Pembeli | *Pull*: merchant memindai QR pembeli lalu menarik dana | Transportasi, parkir, ritel modern |

MPM sendiri ada dua varian. **MPM statis** dicetak sekali di stiker dan nominalnya diisi pembeli. **MPM dinamis** dibuat per transaksi dengan nominal yang sudah diisi merchant. Belakangan juga ada **QRIS TAP** yang memakai NFC. Menurut BI, pesannya berbasis standar QRIS CPM, hanya saja dikirim lewat gelombang NFC alih-alih ditampilkan sebagai gambar QR.

Keduanya diturunkan dari spesifikasi EMVCo, tapi format payload-nya sangat berbeda. Kita bedah satu per satu.

## Bedah payload MPM: teks biasa plus checksum

Payload QRIS MPM adalah string ASCII berformat **TLV** (*Tag-Length-Value*): dua digit ID, dua digit panjang, lalu nilainya. Berikut contoh QRIS statis buatan kami di lab. Semua isinya fiktif:

```text
00020101021126430016ID.CO.CONTOH.WWW011993600000000000000015204581253033605802ID5913WARUNG CONTOH6005TEGAL6304F1D5
```

Kalau diurai:

| ID | Len | Nilai | Arti |
|---|---|---|---|
| `00` | 02 | `01` | Payload Format Indicator |
| `01` | 02 | `11` | Point of Initiation: `11` statis, `12` dinamis |
| `26` | 43 | `0016ID.CO...` | Merchant Account Information: identitas penyelenggara dan akun merchant |
| `52` | 04 | `5812` | Merchant Category Code |
| `53` | 03 | `360` | Mata uang (360 = Rupiah) |
| `58` | 02 | `ID` | Kode negara |
| `59` | 13 | `WARUNG CONTOH` | Nama merchant |
| `60` | 05 | `TEGAL` | Kota |
| `63` | 04 | `F1D5` | **CRC** |

Bagian yang paling penting buat kita adalah tag `63`. Nilainya adalah CRC-16/CCITT-FALSE (polinomial `0x1021`, nilai awal `0xFFFF`) yang dihitung dari seluruh isi sebelumnya:

```python
def crc16_ccitt_false(data: bytes) -> str:
    crc = 0xFFFF
    for b in data:
        crc ^= b << 8
        for _ in range(8):
            crc = ((crc << 1) ^ 0x1021) if crc & 0x8000 else (crc << 1)
            crc &= 0xFFFF
    return f"{crc:04X}"
```

**CRC bukan tanda tangan digital.** CRC hanya mendeteksi data yang rusak tidak sengaja, misalnya QR yang tergores. Siapa pun bisa mengubah nilai di payload lalu menghitung ulang CRC-nya dalam satu baris kode. Di lab kami, mengubah QRIS statis menjadi dinamis dengan nominal `25000` cukup dengan menambah tag `54` dan menghitung ulang CRC. Hasilnya tetap valid secara format.

Lalu kenapa ini tidak jadi bencana? Karena **QR-nya tidak memegang uang.** Yang menentukan uang mengalir ke mana adalah akun merchant di tag `26` sampai `51`, dan akun itu harus terdaftar di penyelenggara (acquirer) yang berizin BI. Mengubah tag `59` jadi "MASJID RAYA" tidak membuat uang masuk ke masjid. Uang tetap mengalir ke pemilik akun merchant di dalam QR itu.

Artinya, model keamanan QRIS MPM sebenarnya sederhana: **integritas QR tidak dijamin, yang dijamin adalah identitas penerima di sisi server.** Semua serangan nyata terhadap MPM memanfaatkan kenyataan ini.

## Kenapa "scan QRIS langsung kena hack" itu menyesatkan

Sekarang kembali ke video viral tadi. Dari struktur payload di atas, sudah kelihatan kenapa klaimnya tidak masuk akal:

1. **QRIS dipindai lewat aplikasi pembayaran, bukan kamera bawaan.** Orang membayar QRIS dari m-banking atau e-wallet. Aplikasi itu hanya mau memproses payload berformat QRIS.
2. **Isinya data, bukan perintah.** Aplikasi mengurai TLV, lalu mengambil nama merchant, nominal, dan akun tujuan. Setelah itu aplikasi menampilkan layar konfirmasi dan meminta PIN. Tidak ada bagian payload yang "dijalankan".
3. **Tidak ada langkah yang membuka akses ke data HP.** Memindai QRIS tidak memberi izin apa pun ke pihak lain, tidak memasang aplikasi, dan tidak membuka sesi ke perangkat kamu.

Yang sering dicampuradukkan adalah **QR biasa berisi URL**. Kalau QR seperti itu dipindai dengan kamera bawaan, HP akan menawarkan membuka link. Link itu bisa mengarah ke situs phishing atau meminta kamu memasang APK. Ini modus *quishing*, dan memang berbahaya. Tapi itu **bukan QRIS**. Kalau QR berisi URL dipindai dari aplikasi pembayaran, umumnya aplikasi akan menolaknya karena formatnya bukan QRIS.

Sebagai praktisi, kami tidak akan bilang parser QR di aplikasi mana pun mustahil punya bug. Setiap parser bisa punya bug. Tapi klaim "scan QRIS = data dicuri" sebagai modus massal tidak didukung bukti, dan Cek Fakta Tempo pun menilai klaim video itu menyesatkan.

## Ancaman MPM yang benar-benar terjadi

Kalau QR-nya tidak bisa meretas HP, bagaimana orang tertipu lewat QRIS? Polanya selalu sama: **membuat korban mengirim uang ke akun yang salah, secara sadar.**

### 1. Stiker ditimpa

Modus paling terkenal di Indonesia adalah kasus QRIS kotak amal masjid. Polisi menyebut tersangkanya menempelkan stiker QRIS miliknya di 38 titik kotak amal. Caranya macam-macam: menimpa stiker resmi, menempel di samping stiker yang ada, atau menempel di lokasi yang belum punya QRIS. Akun QRIS pelaku memakai nama "Restorasi Mesjid", jadi saat jemaah memindai, nama yang muncul terdengar wajar.

Secara teknis tidak ada yang diretas. QR-nya asli, akunnya asli, transaksinya sah. Yang dimanipulasi hanyalah **stiker fisik dan ekspektasi korban**.

### 2. QRIS Transfer yang menyamar jadi "refund"

Modus yang lebih baru memanfaatkan perbedaan **QRIS Bayar** dan **QRIS Transfer**. Polanya begini: pelaku membuat QRIS di m-banking miliknya sendiri dengan nominal tertentu. Lalu ia menghubungi korban lewat WhatsApp, menyamar sebagai kurir, dan menawarkan "pembatalan otomatis" atau "refund". Korban mengira memindai QR untuk menerima uang. Padahal memindai QR itu justru mengirim uang dari rekening korban ke pelaku.

Ini rekayasa sosial murni. Pertahanannya juga sederhana: **baca layar konfirmasi.** Tidak ada mekanisme refund yang mengharuskan kamu memindai QR dan memasukkan PIN.

### 3. Bukti bayar palsu

Ini kebalikannya. Pembeli menunjukkan screenshot "transaksi berhasil" palsu ke merchant yang tidak mengecek notifikasi masuk. Satu-satunya bukti yang sah adalah notifikasi di aplikasi merchant, bukan layar HP pembeli.

## Bedah payload CPM: token yang kamu tunjukkan ke kasir

CPM bekerja dengan arah sebaliknya. Aplikasi pembeli membuat QR, lalu merchant memindainya untuk menarik dana. Formatnya bukan TLV ASCII seperti MPM, melainkan **BER-TLV ala EMV kartu chip yang di-encode Base64**, mengikuti spesifikasi EMVCo Consumer-Presented Mode. Ini contoh payload fiktif dari lab kami:

```text
hQVDUFYwMWFUTwegAAAGAhAQUARRUklTWgiTYAAAAAASNF8gDEJVREkgU0FOVE9TT19QEGJ1ZGlAY29udG9oLnRlc3RjF58mCBEiM0RVZneInzYCAAGfNwTK/rq+
```

Kalau di-decode dan diurai:

```text
85 = CPV01                       # Payload Format Indicator
61:                              # Application Template
  4F = A0000006021010            # Application ID
  50 = QRIS                      # Application Label
  5A = 9360000000001234          # Application PAN (biasanya token)
  5F20 = BUDI SANTOSO            # Cardholder Name
  5F50 = budi@contoh.test        # Issuer URL  <-- perhatikan
  63:                            # Application Specific Transparent Template
    9F26 = 1122334455667788      # Application Cryptogram
    9F36 = 0001                  # Application Transaction Counter
    9F37 = CAFEBABE              # Unpredictable Number
```

Tag-tag ini persis seperti tag di kartu chip EMV. Keamanan transaksi CPM idealnya bersandar pada tiga hal:

- **Token, bukan nomor rekening asli**, di tag `5A`.
- **Cryptogram** (`9F26`) dan **counter** (`9F36`) yang membuat setiap QR hanya berlaku untuk satu transaksi.
- **Masa berlaku yang pendek.** QR CPM umumnya kedaluwarsa atau diperbarui otomatis dalam waktu singkat.

Masalahnya ada di poin terakhir. Selama masa berlakunya, QR CPM adalah **instrumen pembayaran pembawa** (*bearer*): siapa yang memindai, dia yang bisa memprosesnya. Karena itu screenshot QR CPM yang dikirim ke grup atau terekam kamera orang lain bukan hal sepele.

### Temuan dari pentest: data pribadi ikut terbawa di QR

Di salah satu engagement pentest fitur QRIS CPM pada aplikasi mobile banking, kami melakukan langkah sederhana: mengambil screenshot QR yang ditampilkan aplikasi, men-decode-nya dengan library QR biasa (`pyzbar`), lalu mengurai struktur EMV TLV-nya. Tanpa autentikasi, tanpa dekripsi, dan tanpa akses ke aplikasi.

Hasilnya, payload itu memuat:

- **Nama lengkap pengguna** di tag `5F20` (Cardholder Name),
- **Alamat email pribadi** di tag `5F50`, padahal menurut spesifikasi tag itu seharusnya berisi *Issuer URL*, bukan data nasabah,
- **Token PAN** di tag `5A`.

Artinya, siapa pun yang mendapat gambar QR itu, entah dari screenshot, dari foto, atau dari layar yang terlihat di antrean kasir, bisa membaca nama dan email pemiliknya. Dampaknya bukan pengambilalihan akun. Dampaknya adalah **kebocoran data pribadi** yang membuka jalan untuk profiling dan rekayasa sosial yang lebih meyakinkan ("Halo Pak Budi, kami dari bank, terkait transaksi QRIS Bapak tadi..."). Kami menilainya **Medium** berdasarkan CVSS 4.0, dengan prinsip *data minimization* sebagai acuan perbaikan.

Hasil retest-nya juga menarik untuk dibahas:

- **Email di tag `5F50` dihapus** oleh tim pengembang.
- **Nama pemegang kartu tetap dipertahankan.** Alasannya, field itu dianggap bagian dari implementasi QRIS CPM sesuai pedoman yang berlaku. Sisa risiko ini kemudian diterima secara formal lewat dokumen *risk acceptance*.

Ini contoh klasik bagaimana **standar bisa membawa risiko bawaan**. Spesifikasi EMV memang menyediakan field nama pemegang kartu, karena warisan dari kartu fisik. Tapi QR di layar HP punya model ancaman yang berbeda dengan chip di dalam kartu. QR bisa difoto dari jarak beberapa meter.

Satu catatan positif dari engagement yang sama: build aplikasi yang diproteksi berhasil menahan upaya bypass root detection, SSL pinning, dan instrumentasi Frida yang kami lakukan. Proteksi runtime yang baik membuat penyerang jauh lebih sulit mempelajari API di belakangnya. Tapi proteksi itu **tidak berpengaruh apa-apa** terhadap data yang memang ditampilkan aplikasi ke layar dalam bentuk QR.

## Checklist pentest fitur QRIS

Kalau kamu diminta menguji fitur QRIS, entah sebagai issuer (aplikasi pembeli) atau acquirer (aplikasi merchant), berikut area yang menurut kami wajib dicek:

**Payload dan tampilan**

- [ ] Decode QR CPM dari screenshot. Data apa saja yang ikut terbawa? Nama, email, nomor HP, nomor rekening asli?
- [ ] Apakah tag dipakai sesuai fungsinya? (Contohnya `5F50` yang berisi email.)
- [ ] Berapa lama QR CPM berlaku? Apakah diperbarui otomatis? Apakah bisa dipakai lebih dari sekali?
- [ ] Apakah layar QR dilindungi dari screenshot dan screen recording (misalnya `FLAG_SECURE` di Android)?

**Alur MPM di sisi pembeli**

- [ ] Apakah nama merchant yang ditampilkan berasal dari hasil inquiry ke server, atau hanya dibaca mentah dari tag `59`?
- [ ] Apakah nominal yang ditampilkan di konfirmasi sama dengan nominal yang benar-benar didebit? Uji manipulasi nominal di antara request inquiry dan request pembayaran.
- [ ] Apakah aplikasi membedakan dengan jelas antara "Bayar" dan "Transfer", termasuk arah uangnya?
- [ ] Bagaimana aplikasi menangani payload rusak: CRC salah, panjang tag tidak konsisten, karakter aneh di nama merchant?

**API dan logika bisnis**

- [ ] Verifikasi PIN dilakukan di server, bukan hanya di aplikasi.
- [ ] Replay request pembayaran yang sama, dan uji race condition untuk double payment.
- [ ] IDOR pada riwayat transaksi, detail merchant, dan status pembayaran.
- [ ] Notifikasi dan callback ke merchant: apakah bisa dipalsukan atau diputar ulang?

**Proteksi aplikasi**

- [ ] Root/jailbreak detection, SSL pinning, anti-tampering, dan anti-instrumentation. Uji di build yang dirilis ke publik, bukan hanya di build debug.
- [ ] Penyimpanan lokal: token, cache QR, atau log yang menyimpan payload.

## Untuk pengguna: lima kebiasaan yang cukup

1. **Baca layar konfirmasi sebelum memasukkan PIN.** Cek nama merchant, nominal, dan arah transaksi (bayar atau transfer).
2. **Tidak ada refund lewat scan QR.** Kalau ada yang menyuruh kamu memindai QR untuk *menerima* uang, itu penipuan.
3. **Curigai stiker QRIS yang tampak ditempel di atas stiker lain**, apalagi kalau nama merchant yang muncul tidak sesuai tempatnya.
4. **Jangan bagikan screenshot QR CPM kamu.** Itu instrumen pembayaran, sekaligus bisa berisi data pribadi.
5. **QR yang membuka link bukan QRIS.** QRIS dipindai dari aplikasi pembayaran. QR yang meminta kamu membuka situs atau memasang aplikasi harus dicurigai.

---

QRIS bukan teknologi yang rapuh. Ia juga bukan teknologi yang ajaib. Payload-nya transparan, integritas QR-nya lemah secara desain, dan seluruh keamanannya bertumpu pada identitas akun di server serta kewaspadaan orang yang memindai. Itu sebabnya penipuan QRIS di dunia nyata hampir selalu berupa rekayasa sosial, bukan peretasan. Sebaliknya, konten yang menakut-nakuti dengan klaim teknis palsu justru membuat orang lengah terhadap ancaman yang sebenarnya.

Punya pengalaman menguji fitur QRIS atau menemukan modus baru? Diskusi di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- Cek Fakta Tempo, [Menyesatkan, Video Modus Pencurian Data dengan QRIS](https://www.tempo.co/cekfakta/menyesatkan-video-modus-pencurian-data-dengan-qris--1171497)
- Bank Indonesia, [Quick Response Code Indonesian Standard (QRIS)](https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/default.aspx)
- Bank Indonesia, [QRIS TAP](https://www.bi.go.id/id/fungsi-utama/sistem-pembayaran/ritel/kanal-layanan/qris/qris-tap/default.aspx)
- Bank Indonesia, [Bahan Sosialisasi QRIS](https://www.bi.go.id/id/edukasi/Documents/Bahan-Sosialisasi-QRIS.pdf)
- EMVCo, [EMV QR Code Specification for Payment Systems: Consumer-Presented Mode](https://mvallim.github.io/emv-qrcode/docs/EMVCo-Consumer-Presented-QR-Specification-v1-1.pdf)
- EMVCo, [EMV QR Code Specification for Payment Systems: Merchant-Presented Mode](https://mvallim.github.io/emv-qrcode/docs/EMVCo-Merchant-Presented-QR-Specification-v1-1.pdf)
- Bisnis.com, [Tersangka Tempel Stiker QRIS Palsu di 38 Tempat](https://kabar24.bisnis.com/read/20230411/16/1645850/tersangka-tempel-stiker-qris-palsu-di-38-tempat-berikut-titik-lokasinya)
- Katadata, [Tersangka Penipuan QRIS Ditangkap, Berikut 38 Titik yang Jadi Sasaran](https://katadata.co.id/amp/berita/nasional/643554ef0bf48/tersangka-penipuan-qris-ditangkap-berikut-38-titik-yang-jadi-sasaran)
- detikInet, [Kasus QRIS Masjid, Kok Bisa Tak Pakai Nama Asli?](https://inet.detik.com/security/d-6669985/kasus-qris-masjid-kok-bisa-tak-pakai-nama-asli)
- Kontan, [Penipuan dengan QRIS Transfer via WhatsApp Kian Marak, Begini Modusnya](https://nasional.kontan.co.id/news/penipuan-dengan-qris-transfer-via-whatsapp-kian-marak-begini-modusnya-1?page=all)
- CWE-359, [Exposure of Private Personal Information to an Unauthorized Actor](https://cwe.mitre.org/data/definitions/359.html)
