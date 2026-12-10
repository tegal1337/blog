---
title: "\"Bang, Bisa Hack Balik?\" Kenapa Permintaan Itu Hampir Selalu Mission Impossible"
date: 2026-12-11T02:20:00+07:00
url: /bang-bisa-hack-balik/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Opini]
tags: [Opini, Social Engineering, Phishing, Zero Click, Scamming, Cybersecurity]
description: "Opini praktisi soal persepsi bahwa hack akun, hack HP, melacak, atau hack balik penipu itu gampang dan murah, termasuk konten kreator yang menjualnya sebagai tontonan. Kenyataannya, korban hampir selalu jebol lewat human error, sementara hack tanpa bantuan korban harganya jutaan dolar."
cover:
  image: cover.png
  alt: "Chat berisi permintaan jasa hack yang tidak realistis"
  relative: true
---

Kalau kamu kerja di security dan sedikit aktif di media sosial, pasti pernah dapat DM semacam ini:

> "Bang, bisa hack IG mantan saya?"
>
> "Akun FB saya dibajak, tolong hack balik dong."
>
> "Saya ditipu, ini nomor rekening penipunya. Bisa dibobol nggak, bang? Biar uang saya balik."
>
> "Bisa sadap WA pacar? Berapa harganya?"

Biasanya ditutup dengan kalimat sakti: *"Bang kan hacker."*

Saya paham kenapa orang bertanya. Film, konten "hacker" di media sosial, dan iklan jasa hack murah membentuk persepsi bahwa meretas akun atau HP orang itu cuma soal ketik-ketik cepat di layar hitam. Tapi sebagai praktisi, jujur saja: lama-lama ini melelahkan. Bukan karena kami tidak mau membantu, tapi karena hampir semua permintaan itu **berangkat dari pemahaman yang terbalik** soal bagaimana orang sebenarnya kena hack.

## Kebanyakan korban tidak "di-hack". Mereka ditipu.

Mari mulai dari kasus yang paling sering terjadi. Hampir semua cerita "akun saya di-hack" atau "rekening saya dibobol" yang sampai ke kami polanya sama:

- Klik link "cek resi", "undian berhadiah", atau "verifikasi akun", lalu memasukkan username, password, dan OTP di situs palsu.
- Memasang APK yang dikirim lewat WhatsApp dengan nama "Undangan Pernikahan", "Foto Paket", atau "Surat Tilang". APK seperti ini dirancang untuk mencuri SMS OTP, membajak akun WhatsApp atau Telegram, lalu mengirim pesan penipuan ke kontak korban.
- Memberikan kode verifikasi WhatsApp ke orang yang mengaku "salah kirim kode".
- Memakai password yang sama di banyak tempat, lalu salah satu layanan itu bocor.

Tidak ada zero-day di situ. Tidak ada exploit kernel. Yang dieksploitasi adalah **kepercayaan, rasa penasaran, dan rasa panik**.

Data global juga bilang hal yang sama. Laporan Verizon DBIR 2025 mencatat elemen manusia terlibat di sekitar 60% kebocoran yang dikonfirmasi. Sebagian besar berupa penyalahgunaan kredensial dan aksi sosial seperti phishing dan pretexting.

Penyerang tidak meretas sistem WhatsApp, Instagram, atau bank. Mereka meretas **orangnya**. Dan di situlah letak masalah logika "hack balik".

## Asimetri yang tidak dipahami orang

Coba bandingkan dua situasi.

**Penipu menyerang korban.** Penipu cukup mengirim ribuan pesan. Dari sekian banyak penerima, pasti ada yang lengah dan mengklik, memasang APK, atau menyebutkan OTP. Penipu tidak butuh skill tinggi. Ia butuh **volume dan satu kesalahan korban**.

**Korban minta "hack balik" penipu.** Sekarang posisinya dibalik: kita diminta masuk ke akun, HP, atau rekening orang tertentu **tanpa orang itu melakukan kesalahan apa pun ke kita**. Penipu tidak akan mengklik link kita. Penipu tidak akan memasang APK kiriman kita. Penipu jelas tidak akan menyebutkan OTP-nya.

Artinya, yang diminta bukan lagi "phishing". Yang diminta adalah serangan yang berhasil tanpa interaksi target sama sekali. Di industri, itu namanya **zero-click exploit**. Dan di sinilah fantasi bertemu kenyataan.

## Berapa harga hack tanpa bantuan korban?

Zero-click exploit untuk HP modern bukan barang yang dijual di grup Telegram seharga pulsa. Ini salah satu komoditas paling mahal di dunia keamanan.

Sebagai gambaran dari pasar yang terbuka ke publik:

- Broker exploit Crowdfense memasang harga **USD 5 juta** untuk zero-click full chain Android, **USD 5 sampai 7 juta** untuk iOS, dan **USD 7 sampai 9 juta** untuk zero-click lewat SMS/MMS.
- Dalam persidangan WhatsApp melawan NSO Group, terungkap bahwa "harga standar" akses spyware Pegasus untuk klien Eropa adalah sekitar **USD 7 juta**, belum termasuk biaya tambahan untuk vektor infeksi tersembunyi.

Pembelinya adalah pihak dengan anggaran sangat besar. Dan exploit seperti itu bisa "hangus" begitu ditambal vendor, jadi tidak dipakai sembarangan untuk urusan akun Instagram atau rekening penampungan penipu.

Sekarang bandingkan dengan iklan "jasa hack WA/IG, 100% berhasil, mulai Rp500 ribu". Kalau seseorang benar-benar punya kemampuan masuk ke HP siapa pun tanpa interaksi, ia tidak akan menjualnya ratusan ribu ke orang asing di media sosial. Hitungannya sederhana: **jasa hack murah itu hampir pasti penipuan.**

## Jasa hack: penipuan untuk korban penipuan

Ini bagian yang paling bikin miris. Orang yang baru saja ditipu biasanya sedang panik dan berharap ada jalan pintas. Celah emosional itu dimanfaatkan penipu gelombang kedua: "jasa hacker", "jasa recovery akun", "bisa tarik dana dari rekening penipu".

Polanya sudah sangat dikenal di dunia dan punya nama sendiri: *recovery scam*. Penipu mengaku bisa memulihkan dana atau akun korban, padahal itu hanya cara untuk menipu korban yang sama untuk kedua kalinya. Variannya macam-macam: minta "biaya software extractor", "biaya admin", "deposit verifikasi", dan seterusnya. Aturan sederhananya: siapa pun yang meminta bayaran di muka untuk "memulihkan" dana atau akun hampir pasti penipu.

Jadi kalau ada yang menawarkan "hack balik" dengan bayaran di muka, kemungkinan besar kamu tidak sedang bertemu hacker. Kamu sedang bertemu penipu berikutnya.

## "Bobol rekening penipunya aja, bang"

Ini permintaan yang paling sering, dan paling tidak dipahami.

Rekening bank bukan milik penipu secara teknis. Rekening itu adalah catatan di sistem inti bank. Untuk "membobol rekening penipu", kamu harus menyerang **sistem bank** atau menipu **orangnya** supaya menyerahkan akses m-banking. Yang pertama artinya menyerang infrastruktur keuangan yang dijaga berlapis. Yang kedua artinya kita menjadi penipu.

Lagi pula, uang hasil penipuan jarang diam di satu rekening. Pelaku membangun rantai transaksi dan memindahkan dana ke banyak rekening dalam hitungan menit, justru supaya sulit dilacak.

Yang benar-benar bisa menghentikan aliran dana itu adalah **pihak yang memegang sistemnya**, yaitu bank, bukan "hacker". Bank bisa menahan transaksi dan memblokir rekening penerima selama dananya masih ada di sistem. Kuncinya satu: **kecepatan melapor**. Makin lama kamu menunggu, makin jauh dana berpindah dan makin kecil peluang diselamatkan.

Tidak glamor. Tidak ada adegan layar hitam. Tapi jalur ini yang benar-benar bisa memblokir rekening penipu.

## Konten "melacak penipu" yang sebenarnya cuma panggung

Sebagian besar persepsi keliru ini tidak muncul sendiri. Ia dipupuk oleh konten. Di TikTok, Reels, dan YouTube Shorts gampang sekali menemukan video dengan format yang sama: kreator "melacak penipu", "mengetahui lokasi penipu dalam 10 detik", "hack balik HP penipu", lengkap dengan layar terminal hijau yang menggulung cepat, musik tegang, dan peta yang di-zoom dramatis.

Sebagai praktisi, mari kita bedah apa yang biasanya sebenarnya terjadi di video seperti itu:

- **Terminal yang menggulung itu dekorasi.** Teks hijau yang bergerak cepat bisa dibuat dengan skrip sederhana atau situs "hacker simulator". Kalau di layar tidak ada perintah yang bisa diikuti, input yang jelas, dan output yang masuk akal, besar kemungkinan itu hanya properti syuting.
- **"Lacak lokasi lewat link" itu IP logger.** Kreator mengirim link ke penipu. Saat link dibuka, yang didapat adalah alamat IP dan perkiraan lokasi dari database geolokasi. Masalahnya, penyedia database geolokasi sendiri menegaskan datanya **tidak pernah cukup presisi** untuk menemukan rumah, orang, atau alamat jalan tertentu. Di jaringan seluler, satu IP publik bisa dipakai bersama oleh banyak pelanggan lewat CGNAT, dan IP-nya bisa tercatat di kota lain tempat gateway operator berada. "Penipunya ada di sini!" sambil menunjuk titik di peta itu paling jauh berarti "penipunya pakai operator X, mungkin di provinsi Y".
- **"Cek nomor penipu" itu bukan pelacakan.** Aplikasi caller ID dan pengecekan nomor hanya menampilkan data yang sudah terkumpul, misalnya nama yang disimpan pengguna lain di kontaknya, atau operator yang menerbitkan nomor. Itu bukan identitas pemilik sebenarnya, apalagi lokasinya.
- **Banyak yang memang settingan.** Penipu yang "ketakutan" di telepon, korban yang "uangnya kembali" di akhir video, dan semua adegan yang terlalu rapi untuk kejadian nyata tidak pernah bisa diverifikasi penonton. Formatnya dibuat untuk satu tujuan: engagement.

Kenapa ini masalah, bukan sekadar hiburan?

1. **Membentuk ekspektasi palsu.** Korban jadi percaya bahwa penipu bisa dilacak dan dibalas dalam hitungan menit. Ketika praktisi bilang tidak bisa, kami dianggap tidak kompeten atau tidak mau membantu.
2. **Menyuplai pasar jasa hack palsu.** Konten seperti ini menarik ribuan DM dari korban yang putus asa. Kolom komentarnya jadi ladang subur bagi akun "jasa recovery" yang siap menipu untuk kedua kalinya.
3. **Berisiko salah sasaran.** "Lokasi penipu" yang diumumkan dari IP seluler bisa menunjuk ke area tempat ribuan orang tidak bersalah tinggal. Nomor atau rekening yang dibeberkan juga bisa milik orang yang identitasnya dipinjam atau dicuri.
4. **Mengajarkan hal yang salah.** Bukannya mendorong penonton melapor cepat ke bank dan mengamankan akun, konten seperti ini menjual fantasi bahwa ada "hacker baik" yang akan membereskan semuanya.

Bukan berarti semua konten keamanan siber itu sampah. Banyak kreator yang benar-benar mengedukasi soal modus penipuan, cara mengamankan akun, dan apa yang harus dilakukan setelah tertipu. Bedanya gampang dilihat: konten yang jujur menjelaskan **cara kerja dan batasannya**. Konten sampah menjual **sensasi dan janji**.

## Hack balik itu tetap pidana

Satu lagi yang sering dilupakan: **menjadi korban tidak memberimu izin untuk meretas.**

Masuk ke akun atau sistem elektronik milik orang lain tanpa hak adalah akses ilegal menurut Pasal 30 UU ITE, dengan ancaman pidana di Pasal 46 sampai 6, 7, atau 8 tahun penjara dan denda hingga Rp600, 700, atau 800 juta, tergantung ayatnya. Tidak ada pengecualian "tapi dia penipu duluan".

Ini juga yang membedakan praktisi dengan penjahat. Pentester bekerja dengan **izin tertulis, scope yang jelas, dan aturan main**. Tanpa itu, apa pun alasannya, yang kita lakukan adalah kejahatan yang sama dengan yang ingin kita lawan.

## Jadi, praktisi security bisa bantu apa?

Bukan berarti kami tidak bisa membantu sama sekali. Hanya saja bantuannya tidak seperti di film:

- **Mengamankan perangkat.** Cek apakah ada APK mencurigakan, cabut izin aksesibilitas dan pembacaan SMS, dan sarankan reset pabrik kalau perlu.
- **Memulihkan akun lewat jalur resmi.** Hampir semua platform punya proses recovery. Prosesnya membosankan, tapi itu satu-satunya cara yang sah.
- **Menutup pintu yang sama.** Ganti password, aktifkan verifikasi dua langkah, putus sesi login di perangkat lain, dan berhenti memakai password yang sama di banyak tempat.
- **Membantu mengumpulkan bukti** untuk dilaporkan ke bank dan platform: screenshot chat, nomor rekening tujuan, waktu transaksi, dan link yang diklik.
- **Edukasi** supaya kejadian yang sama tidak terulang ke keluarga atau teman.

Itu pekerjaan yang realistis, legal, dan benar-benar mengurangi kerugian.

---

Saya mengerti rasa frustrasinya. Ditipu itu menyakitkan, dan wajar kalau ingin membalas. Tapi meminta praktisi untuk "hack balik" penipu sama saja dengan meminta montir memperbaiki mobil yang dicuri dengan cara mencuri mobil si pencuri.

Kenyataannya, eksploit paling ampuh di dunia ini tidak dijual seharga Rp500 ribu. Ia sudah terpasang di kepala kita masing-masing: lengah, panik, dan terlalu percaya. Penambalnya juga bukan zero-day, melainkan kebiasaan membosankan yang sering kita abaikan: jangan klik sembarangan, jangan pasang APK dari chat, jangan bagikan OTP, dan lapor secepatnya kalau sudah terlanjur.

Pernah dapat DM "bang, bisa hack?" yang paling absurd? Ceritakan di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- Verizon, [2025 Data Breach Investigations Report](https://www.verizon.com/business/resources/reports/dbir/)
- Mimecast, [Verizon: 60% of breaches involve human error](https://www.mimecast.com/blog/verizon-60-of-breaches-involve-human-error/)
- Kompas TV, [Malware Tria Stealer Sasar Android via APK Undangan Nikah Palsu](https://www.kompas.tv/lifestyle/613512/malware-tria-stealer-sasar-android-via-apk-undangan-nikah-palsu-begini-cara-hindarinya)
- detikInet, [Awas, Penipuan 'Undangan Pernikahan' di WA Bisa Kuras Rekening](https://inet.detik.com/security/d-6537689/awas-penipuan-undangan-pernikahan-di-wa-bisa-kuras-rekening)
- SecurityAffairs, [Crowdfense is offering a larger 30M USD exploit acquisition program](https://securityaffairs.com/161584/hacking/crowdfense-30m-exploit-acquisition-program.html)
- TechCrunch, [Seven things we learned from WhatsApp vs. NSO Group spyware lawsuit](https://techcrunch.com/2025/05/10/seven-things-we-learned-from-whatsapp-vs-nso-group-spyware-lawsuit/)
- MaxMind, [Geolocation accuracy](https://support.maxmind.com/hc/en-us/articles/4407630607131)
- SANS ISC, [Geolocating IPs is harder than you think](https://isc.sans.edu/diary/Geolocating%20IPs%20is%20harder%20than%20you%20think/29834)
- Internet Society Pulse, [Why IP Geolocation Can't Be Trusted for Mobile Networks](https://pulse.internetsociety.org/en/blog/why-ip-geolocation-cant-be-trusted-for-mobile-networks-and-the-global-south/)
- Hukumonline, [Membuka E-mail Orang Tanpa Bermaksud Buruk, Bagaimana Hukumnya?](https://www.hukumonline.com/klinik/a/membuka-e-mail-orang-tanpa-bermaksud-buruk--bagaimana-hukumnya-lt539e8dae4727a)
