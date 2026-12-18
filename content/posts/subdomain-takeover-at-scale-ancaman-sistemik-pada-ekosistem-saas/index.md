---
title: 'Subdomain Takeover at Scale: Ancaman Sistemik pada Ekosistem SaaS'
date: '2025-10-01T08:06:12+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /subdomain-takeover-at-scale-ancaman-sistemik-pada-ekosistem-saas/
author: Danang Avan Maulana
categories:
- Bug Bounty
- Infosec
tags:
- Infosec
- OWASP Top 10
- Security Misconfiguration
- Subdomain Takeover
description: 'Kenapa subdomain takeover di platform SaaS seperti Intercom, Mintlify, dan lainnya menjadi risiko supply chain, termasuk temuan bypass verifikasi TXT record dan mitigasinya.'
wp_id: 5056
cover:
  image: ChatGPT-Image-1-Okt-2025-22.04.32.png
  alt: 'Subdomain Takeover at Scale: Ancaman Sistemik pada Ekosistem SaaS'
  relative: true
authors:
- dalpan
---

*Seri Lanjutan dari [Deep Dive into Subdomain Takeover](/deep-dive-into-subdomain-takeover/)*

Di artikel sebelumnya kita membahas secara teknis bagaimana [subdomain takeover](/deep-dive-into-subdomain-takeover/) bekerja: CNAME mengarah ke layanan eksternal yang sudah tidak aktif, dan akhirnya bisa ditakeover oleh attacker. Itu sudah cukup serius kalau terjadi di satu organisasi.

Namun, di era ketika perusahaan bergantung pada banyak SaaS (docs, blog, LMS, customer support, analytics, API gateway, dan lainnya), satu subdomain takeover kecil bisa jadi pintu masuk ke ekosistem yang lebih luas. Inilah yang kita sebut *supply chain risk*.

Bayangkan skenario ini (berdasarkan pola nyata yang sudah pernah team Tegalsec temukan):

- Sebuah crypto exchange menggunakan platform support/help Intercom untuk halaman support centernya. Domain `help.redacted.com` diarahkan ke `custom.intercom.help`.
- Setelah beberapa bulan, project halaman support centernya dihentikan, tapi CNAME tetap hidup. Domain masih aktif.
- Attacker membuat workspace Intercom sendiri, misalnya dengan akun trial, lalu mengklaim custom domain tersebut.
- Sekarang attacker bisa host halaman palsu di `help.redacted.com` – domain resmi, dengan TLS valid, tampak legit.

![](diagram-export-07-10-2025-17.09.09-e1759848374154.png)

Dampak supply chain di sini bukan cuma reputasi, tapi:

- Phishing (trust hijack) : Pengguna percaya pada domain help resmi dan bisa saja membocorkan informasi sensitif.
- Cookie & script abuse : jika situs utama memakai cookie berlingkup `.redacted.com` atau memuat script/resource dari subdomain yang diambil alih, attacker bisa mencuri cookie sesi atau menjalankan JavaScript di konteks yang dipercaya.
- Credential Harvest : Alur login SSO atau form dukungan palsu dapat dibuat terlihat sah di bawah domain resmi.
- Data Exfiltration : Penyerang bisa men-capture pesan, lampiran, atau data formulir yang dikirim pengguna.
- Regulatory Impact : Konsekuensi finansial/hukum jika data pelanggan terekspos, terutama relevan untuk sektor kripto dan keuangan.

### Kenapa Supply Chain Memperburuk Risiko

Ada beberapa faktor unik yang membuat subdomain takeover *di platform SaaS* lebih parah:

| Faktor | Penjelasan singkat | Contoh dampak / konsekuensi |
| --- | --- | --- |
| **Fragmentasi vendor** | Dari dokumentasi -&gt; LMS -&gt; blogging -&gt; CRM, tiap departemen bisa pilih tool sendiri. | Security team sering tidak tahu semua custom domain yang aktif. |
| **Low-cost entry** | Banyak SaaS mengizinkan klaim custom domain gratis atau mudah tanpa verifikasi. | Attacker menunggu domain terlantar lalu klaim tenant di provider. |
| **Persistence** | Rekam DNS (CNAME) sering dibiarkan bertahun-tahun setelah project dihentikan. | CNAME tetap ada -&gt; titik takeover tersedia meski project sudah mati. |
| **Chained impact** | Takeover satu subdomain dapat digunakan untuk menyebarkan payload ke aset lain (embed JS, redirect, social engineering). | `blog.example.com` kena takeover -&gt; pasang JS yang menarget `dashboard.example.com`. |

### Riset Tegalsec: SaaS-SaaS Supply Chain

Dari hunting dan pentest, kami menemukan beberapa SaaS yang pernah menjadi titik takeover:

- Intercom : platform support/help widget & docs (bisa host help centers, support widgets, etc.).
- Mintlify : dokumentasi developer (sering di fintech/crypto).
- FreeFlarum : komunitas/forum project kecil-menengah.
- Hashnode / Stoplight : blog + API docs.
- TalentLMS : learning portal karyawan.
- Slab : knowledge base internal perusahaan.
- Baserow : database low-code.

![](output-3-scaled.png)

Semua platform di atas mendukung **custom domain**, dan kami pernah menemukan kasus *orphaned domain* di platform-platform tersebut. Artinya, risiko ini bukan hanya milik startup kecil. Organisasi besar pun bisa terdampak.

Selain publikasi temuan dan analisis, kami juga merilis public tool untuk membantu komunitas melakukan deteksi dini terhadap subdomain takeover di rantai SaaS. Salah satunya adalah **[Subdosec](https://github.com/tegal1337/subdosec)** — open source project dari Tegalsec yang berfokus pada otomasi hunting, fingerprinting CNAME, dan validasi misconfigurasi.

![](new_demo.gif)

Tujuan Subdosec adalah agar hunter maupun defender bisa:

- Mengidentifikasi *orphaned custom domains* di platform SaaS.
- Membantu membuat fingerprint YAML untuk provider baru.
- Menyediakan pipeline scanning yang bisa diintegrasikan ke CI/CD atau workflow bug bounty.

Dengan Subdosec, riset supply chain takeover tidak berhenti pada laporan kasus saja, tetapi juga menyediakan *defensive capability* yang bisa dipakai tim security maupun komunitas.

### **Attack Chain Supply Chain — Unauthorized Domain Claim via Misconfigured TXT Record Verification**

Saya tuliskan salah satu contoh temuan hasil research saya mengenai Misconfigured TXT Record Verification pada fitur Custom Domain.

**Summary**  
Sebuah miskonfigurasi pada fitur custom domain dari salah satu platform SaaS memungkinkan pihak tidak berwenang mengklaim subdomain atau domain yang diarahkan ke `ext.vendor.com / ext.na.vendor.com`. Celah ini muncul karena mekanisme verifikasi TXT record tidak diterapkan secara ketat. Sistem tetap menerima konfigurasi domain selama CNAME benar, meskipun TXT record gagal diverifikasi. Akibatnya, ownership verification bisa dilewati.

![](Screenshot-2025-10-01-211446.png)

Fitur custom domain seharusnya memverifikasi kepemilikan melalui **dua tahap**:

1. CNAME pointing ke provider.
2. TXT record unik sebagai verifikasi ownership.

Namun hasil uji menunjukkan hanya CNAME yang divalidasi, sementara TXT record lookup diabaikan bila gagal. Akibatnya, siapa pun yang punya akun SaaS ini bisa mengklaim domain/subdomain yang diarahkan ke provider tersebut, tanpa harus benar-benar memilikinya. Hal ini memungkinkan takeover domain dan hosting konten berbahaya dengan legitimasi domain resmi.

![](Screenshot-2025-10-01-211748.png)

*Catatan etika: PoC ini hanya menunjukkan klaim domain dan redirect ke halaman uji yang dikontrol peneliti.*

Selama ini banyak yang mengira subdomain takeover hanya terjadi jika sebuah subdomain menggunakan CNAME tanpa validasi tambahan. Namun, dari temuan nyata saat pengujian, terbukti bahwa meskipun sudah ada mekanisme TXT verification, takeover masih bisa dilakukan karena adanya *misconfiguration* di sistem verifikasi.

Dengan kata lain: CNAME valid + TXT gagal diverifikasi -&gt; tetap bisa diklaim.  
Artinya, custom domain yang sudah memakai TXT record pun tetap rentan takeover apabila platform SaaS tidak menerapkan validasi dengan benar.

### Mitigasi Supply Chain Takeover

Bagi organisasi besar, mitigasinya tidak sekadar hapus CNAME. Ada beberapa lapisan:

1. DNS Hygiene & Asset Inventory

   Audit DNS record secara berkala.  
   Gunakan tool seperti subfinder, amass, dan Subdosec untuk mencari orphaned domain.
2. Vendor Contract & Security Clause

   Tambahkan klausul *custom domain deprovisioning* dalam kontrak SaaS.  
   Vendor wajib auto-reject orphaned domains setelah grace period.
3. Security Automation

   Integrasikan automation scanner  
   Alert jika ada domain yang resolve ke SaaS tapi tidak terclaim.
4. Defense-in-Depth

   Content-Security-Policy (CSP) yang ketat -&gt; jangan izinkan semua subdomain (`*.example.com`) sebagai sumber script, agar subdomain yang diambil alih tidak bisa dipakai menyuntikkan JS ke aplikasi utama.  
   Batasi scope cookie -&gt; jangan set cookie sesi untuk seluruh `.example.com` jika tidak perlu.  
   Monitoring logs -&gt; alert jika traffic tiba-tiba mengarah ke subdomain yang sudah “pensiun”.

### Penutup – Dari Bug Hunter ke Defender

Kalau artikel pertama fokus ke **“how to exploit”**, artikel ini menekankan **“why it matters at scale”**. Supply chain risk dari subdomain takeover bukan sekadar bug satu domain, tapi bisa jadi systemic risk: reputasi hancur, compliance breach, user data bocor, hingga entry point ke serangan APT.

Sebagai researcher, tanggung jawab kita bukan hanya melaporkan, tapi juga menyuarakan ke vendor SaaS & enterprise untuk memperbaiki *lifecycle management* domain mereka.
