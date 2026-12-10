---
title: "AI Nggak Menggantikan Orang Security, Tapi Menggergaji Tangga Kariernya"
date: 2026-12-11T01:15:00+07:00
url: /ai-hackbot-dan-tangga-karier/
author: Danang Avan Maulana
authors: [dalpan]
categories: [Infosec, Opini]
tags: [AI, Cybersecurity, Karier, Pentest, SOC, Hackbot]
description: "Opini soal tren konsultan dan perusahaan membangun hackbot AI sendiri: siapa yang sebenarnya tergeser, kenapa junior paling kena, dan kenapa industri ini tetap butuh manusia, minimal untuk tanda tangan dan disalahkan."
cover:
  image: cover.png
  alt: "Log agent AI yang menunggu tanda tangan manusia"
  relative: true
---

Belakangan obrolan di tongkrongan security selalu mampir ke topik yang sama: *"Kantor lo udah bikin hackbot sendiri belum?"*

Polanya mirip di mana-mana. Konsultan pentest, MSSP, sampai tim security internal di perusahaan end user sedang membangun agent AI masing-masing. Yang ditugasi membangunnya biasanya bukan anak baru, melainkan para senior. Mereka diminta "menyalin" pengalaman bertahun-tahun ke dalam prompt, playbook, tool chain, dan alur kerja agent: cara recon, cara memilah temuan, cara menulis laporan, sampai insting kapan sebuah anomali layak dikejar.

Pertanyaannya klasik: apakah kerjaan cybersecurity bakal diambil AI?

Jawaban saya: **tidak sepenuhnya, tapi yang tergeser duluan bukan yang kita kira.** Yang paling terancam bukan profesinya, melainkan anak tangga paling bawah, tempat orang belajar sampai jadi senior.

## Hackbot itu sudah nyata, bukan lagi demo

Ini bukan spekulasi. XBOW, sebuah pentester AI otonom, sempat menduduki puncak leaderboard HackerOne untuk wilayah AS setelah mengirim lebih dari seribu laporan kerentanan dalam beberapa bulan. Google lewat Big Sleep, agent hasil kolaborasi Project Zero dan DeepMind, menemukan bug memori yang bisa dieksploitasi di SQLite, dan belakangan dipakai untuk menutup celah yang sedang disiapkan penyerang sebelum sempat dieksploitasi.

Di sisi konsultan, arahnya juga jelas. Bishop Fox menggabungkan tim pentesternya dengan mesin AI internal bernama Cosmos. Kroll memakai harness agentic di dalam assessment yang tetap dipimpin konsultan, dan menyebutnya alat untuk memperkuat praktik pentest, bukan pengganti penilaian profesional. Synack merilis Sara, agent offensive yang temuannya tetap divalidasi peneliti manusia.

Kalau diperhatikan, hampir semua pemain besar memakai pola yang sama: **agent mengerjakan cakupan dan volume, manusia memegang validasi dan keputusan.** Pola ini yang menentukan siapa yang aman dan siapa yang tidak.

## Yang digeser: pekerjaan yang dulu jadi sekolah

Coba lihat pekerjaan apa yang paling cepat diambil agent:

- Di SOC: triase alert, korelasi awal, menulis dan memperbarui tiket. Itu persis pekerjaan analis Tier 1.
- Di pentest: recon, pengecekan checklist, temuan low-hanging seperti misconfiguration dan bug input yang polanya sudah dikenal, sampai draf laporan.
- Di vulnerability management: memilah temuan scanner yang jumlahnya ribuan.

Datanya mulai menunjukkan arah yang sama. Dalam survei AI Adoption Pulse dari ISC2, 52% responden memperkirakan AI security tools akan mengurangi kebutuhan staf entry-level. Analisis AI Workforce Consortium terhadap lowongan kerja mencatat lowongan cybersecurity berlabel senior tumbuh 65% dalam enam bulan yang berakhir Maret 2026, sementara lowongan berlabel junior hanya tumbuh 5,9%. Gartner bahkan memprediksi tim security operations akan punya lebih banyak engineer daripada analis.

Masalahnya, pekerjaan-pekerjaan itu bukan sekadar "kerjaan remeh". Itu **kurikulum**. Dari menatap ribuan alert, seorang analis belajar membedakan noise dan sinyal. Dari mengulang checklist pentest puluhan kali, seorang tester mulai melihat pola yang tidak ada di checklist. Survei ISC2 juga mencatat mayoritas hiring manager butuh 4 sampai 9 bulan untuk melatih staf entry-level sampai bisa bekerja mandiri. Masa itu diisi justru oleh pekerjaan repetitif yang sekarang diambil agent.

Di sinilah ironinya. **Senior yang hari ini membangun hackbot mendapatkan pengalamannya dari pekerjaan yang sedang mereka otomasi.** Kita sedang mengubah pengalaman generasi sekarang menjadi software, sambil menutup jalur yang membuat generasi berikutnya punya pengalaman yang sama.

Ada satu kalimat dari seorang praktisi di artikel CSO Online yang menurut saya tepat sekali: kalau anak tangga terbawah diotomasi tanpa mengganti jalur belajarnya, yang terjadi adalah menukar penghematan hari ini dengan kekurangan talenta beberapa tahun lagi.

## Junior atau mediocre?

Saya mau sedikit mengoreksi framing yang sering muncul. Yang tergeser sebenarnya bukan "junior", tapi **pekerjaan yang bisa dikerjakan tanpa judgment**, dan kebetulan pekerjaan itu paling banyak dipegang junior.

Artinya, senior yang kerjanya cuma menjalankan scanner, menyalin output ke template laporan, lalu menyebutnya pentest juga sama terancamnya. Sebaliknya, junior yang paham kenapa sebuah temuan itu valid, bisa membuktikan dampaknya, dan bisa menjelaskan ke developer cara memperbaikinya, justru jadi orang yang dibutuhkan untuk mengawasi agent.

Garis pemisahnya bukan lama kerja, melainkan **siapa yang bisa memverifikasi**. Di artikel yang sama, ada praktisi yang bilang memverifikasi kesimpulan otomatis butuh senioritas yang lebih tinggi daripada sekadar menghasilkan temuannya. Itu kunci di era hackbot. Agent bisa menghasilkan seribu temuan. Pertanyaannya, siapa yang tahu mana yang benar?

## Kenapa AI belum bisa dilepas sendirian

Hype-nya kencang, jadi wajar kalau kita lihat sisi lainnya juga.

**Angka leaderboard tidak sama dengan kemampuan pentest.** Pencapaian XBOW di HackerOne diukur dari *reputation*, gabungan jumlah laporan dan tingkat penerimaannya, bukan dari besarnya bounty. Laporannya juga direview manusia dulu sebelum dikirim, karena kebijakan HackerOne soal penggunaan AI memang mewajibkannya. Pendiri XBOW sendiri mengakui manusia belum sepenuhnya bisa dilepas dari proses bug hunting.

**AI tanpa judgment menghasilkan sampah dalam skala besar.** Contoh paling gamblang adalah curl. Daniel Stenberg, maintainer-nya, akhirnya menutup program bug bounty curl karena timnya kewalahan menyortir laporan hasil AI yang terdengar teknis tapi isinya ngarang. Tujuannya menghapus insentif bagi orang untuk mengirim laporan yang tidak diriset dengan benar, entah dibuat AI atau tidak. Ironisnya, Stenberg juga mengakui ada laporan bagus yang ditemukan dengan bantuan AI. Bedanya cuma satu: ada manusia yang paham di belakangnya.

**Konteks bisnis tidak ada di log.** Agent bisa menemukan IDOR. Tapi apakah IDOR itu kritis bagi bisnis klien, apakah datanya diatur regulasi, apakah perbaikannya akan mematahkan integrasi partner? Itu butuh orang yang mengerti organisasinya, bukan cuma aplikasinya.

## Minimal buat jadi tumbal

Sekarang bagian yang setengah bercanda tapi sebenarnya serius banget: **kalau semuanya AI, terus kalau ada insiden siapa yang disalahin?**

Ada satu slide pelatihan internal IBM lawas yang belakangan viral lagi di kalangan engineer. Isinya kurang lebih begini: komputer tidak pernah bisa dimintai pertanggungjawaban, maka komputer tidak boleh mengambil keputusan manajemen. Asal-usul slide itu sendiri susah dilacak, tapi pesannya makin relevan.

Di dunia security, akuntabilitas itu konkret dan personal:

- Mantan Chief Security Officer Uber, Joe Sullivan, divonis bersalah karena menghalangi penyelidikan FTC terkait penanganan sebuah insiden kebocoran data.
- SEC menggugat SolarWinds dan CISO-nya, Tim Brown, secara pribadi setelah serangan supply chain SUNBURST. Kasusnya memang akhirnya dihentikan, tapi Brown sendiri bilang para CISO sekarang gugup soal tanggung jawab pribadi atas insiden yang terjadi di bawah pengawasan mereka.

Regulator, auditor, pengadilan, dan klien semuanya butuh **nama**. Laporan pentest butuh orang yang tanda tangan dan bisa dimintai keterangan. Keputusan "risiko ini kita terima" butuh orang yang menanggung konsekuensinya. Agent tidak bisa dipecat, tidak bisa dipanggil sebagai saksi, dan tidak bisa kehilangan sertifikasi.

Jadi lelucon "minimal buat jadi kambing hitam" itu sebenarnya menyentuh hal yang fundamental. Selama akuntabilitas masih melekat ke manusia, profesi ini akan tetap ada. Yang berubah adalah **jumlahnya** dan **apa yang dikerjakan** orang-orang itu.

## Jadi, kalau kamu junior, harus apa?

Bukan nasihat motivasi, cuma hal-hal yang menurut saya realistis:

1. **Belajar memverifikasi, bukan cuma menemukan.** Kalau agent bilang ada SQL injection, kamu harus bisa membuktikan, mereproduksi, dan menjelaskan dampaknya. Atau membuktikan bahwa itu false positive. Skill ini yang paling dicari.
2. **Kejar fundamental yang tidak bisa disingkat.** Protokol, cara kerja OS, autentikasi, logika bisnis aplikasi. Agent mengerjakan pola. Bug paling mahal biasanya ada di luar pola.
3. **Pakai AI, jangan takut AI.** Orang yang bisa mengarahkan agent akan menggantikan orang yang tidak bisa. Bangun hackbot kecilmu sendiri, lihat di mana ia gagal. Kegagalan agent itu justru bahan belajar terbaik.
4. **Ambil pekerjaan yang butuh konteks dan komunikasi.** Menjelaskan risiko ke developer dan manajemen, memprioritaskan perbaikan, mengawal remediasi. Ini yang tidak muncul di output agent.
5. **Bangun rekam jejak publik.** CVE, writeup, tools open source, talk di komunitas. Saat lowongan junior menyempit, bukti kerja nyata jadi pembeda.

Dan untuk para senior dan pemilik perusahaan yang sedang membangun hackbot: **sisakan anak tangganya.** Kalau Tier 1 sudah diambil agent, ubah peran junior menjadi orang yang mengaudit, menyetel, dan menantang agent itu. Kalau tidak, beberapa tahun lagi kita akan punya hackbot yang canggih tapi tidak ada lagi orang yang cukup berpengalaman untuk mengawasinya.

---

AI tidak menghapus cybersecurity sebagai profesi. AI menghapus cara lama kita masuk ke profesi ini. Yang bertahan bukan yang paling lama kerja, melainkan yang bisa menjawab pertanyaan yang tidak bisa dijawab agent: *ini benar atau tidak, penting atau tidak, dan siapa yang bertanggung jawab?*

Setuju, tidak setuju, atau kantor kamu sudah punya hackbot sendiri? Lanjut debat di [Discord TegalSec](https://discord.gg/cyKWK59aUC).

**Referensi**

- TechRepublic, [AI Bug Hunter Sets Milestone By Claiming Top Spot on HackerOne's Leaderboard](https://www.techrepublic.com/article/news-ai-xbow-tops-hackerone-us-leaderboad/)
- CyberScoop, [XBOW's AI bug-hunter and the human in the loop](https://cyberscoop.com/?p=85156)
- LessWrong, [Be skeptical of milestone announcements by young AI startups](https://www.lesswrong.com/posts/qefrWyeiMvWEFRitN/be-skeptical-of-milestone-announcements-by-young-ai-startups)
- Google Project Zero, [From Naptime to Big Sleep](https://projectzero.google/2024/10/from-naptime-to-big-sleep.html)
- The Record, [Google Big Sleep AI tool found bug](https://therecord.media/google-big-sleep-ai-tool-found-bug)
- Bishop Fox, [AI-Augmented Penetration Testing with Cosmos AI](https://bishopfox.com/news/bishop-fox-redefines-offensive-security-at-scale-with-ai-augmented-penetration-testing)
- Kroll, [Agentic AI-Assisted Penetration Testing](https://www.kroll.com/en/publications/cyber/case-studies/agentic-ai-assisted-penetration-testing-reveals-high-impact-risks)
- Synack, [Agentic AI in Pentesting: Trust and Human Oversight](https://www.synack.com/blog/agentic-ai-in-pentesting-trust-human-oversight/)
- ISC2, [2025 AI Adoption Pulse Survey](https://www.isc2.org/insights/2025/07/2025-isc2-ai-pulse-survey)
- ISC2, [Organizations Must Amend Early Career Hiring Practices](https://www.isc2.org/insights/2025/06/isc2-research-organizations-must-amend-early-career-hiring-practices)
- CSO Online, [5 ways AI is reshaping the cybersecurity job market](https://www.csoonline.com/article/4224019/5-ways-ai-is-reshaping-the-cybersecurity-job-market.html)
- BleepingComputer, [Gartner predicts SOCs will have 50% more engineers than analysts](https://bleepingcomputer.com/news/security/gartner-predicts-socs-will-have-50-percent-more-engineers-than-analysts-by-2028)
- The Register, [Curl shutters bug bounty program to remove incentive for submitting AI slop](https://www.theregister.com/2026/01/21/curl_ends_bug_bounty/)
- Simon Willison, [A computer can never be held accountable](https://simonwillison.net/2025/Feb/3/a-computer-can-never-be-held-accountable/)
- CPO Magazine, [SEC Civil Actions Against SolarWinds and Its CISO Dismissed](https://www.cpomagazine.com/?p=40486)
- CyberScoop, [SolarWinds CISO says security execs are 'nervous' about individual liability](https://cyberscoop.com/tim-brown-solarwinds-liability-cyberlawcon/)
