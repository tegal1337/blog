---
title: 'Cross-Platform API Reuse in Mobile Apps: Hidden Attack Surface in Shared Backends'
date: '2025-07-07T09:50:04+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /cross-platform-api-reuse-in-mobile-apps-hidden-attack-surface-in-shared-backends/
author: Danang Avan Maulana
categories:
- Infosec
- Mobile Pentest
- OWASP
tags:
- Infosec
- Mobile Pentest
- OWASP Top 10
description: 'Studi kasus aplikasi Flutter iOS dan Android yang memakai backend API yang sama tanpa pemisahan platform, risikonya, dan rekomendasi seperti scoped token dan app attestation.'
wp_id: 4843
cover:
  image: 59eb7642-3401-4220-8e36-130525edbf49.png
  alt: 'Cross-Platform API Reuse in Mobile Apps: Hidden Attack Surface in Shared Backends'
  relative: true
authors:
- dalpan
---

## Pendahuluan

Dalam ekosistem mobile modern, arsitektur lintas platform seperti Flutter, React Native, dan backend API shared semakin lazim digunakan. Keuntungan *efficiency*, *code reuse*, dan *unified backend* sering dijadikan alasan utama.

Namun, di balik kemudahan ini, terselip celah desain yang jarang disorot: **tidak adanya pemisahan (segregation) antara request dari platform Android dan iOS di sisi backend.**

Studi kasus dalam artikel ini menunjukkan bagaimana sebuah aplikasi iOS yang tampak solid tetap membawa **risk surface identik** dengan versi Android-nya, hanya karena backend API tidak menerapkan *platform validation*. Ini adalah potret nyata dari **A04:2021 – Insecure Design**, dan seringkali tidak terdeteksi hanya melalui dynamic testing permukaan.

---

## Studi Kasus: iOS App dengan Shared Android API

### Latar Belakang

Kami melakukan analisis statis terhadap sebuah aplikasi iOS (.ipa) berbasis Flutter. Seluruh request yang dilakukan oleh aplikasi mengarah ke dua domain publik—yang diketahui sebelumnya juga digunakan oleh versi Android.

Tujuan dari reverse engineering ini adalah untuk menjawab pertanyaan berikut:

> *Apakah backend API cukup cerdas untuk membedakan antara pengguna Android dan iOS?*

Spoiler: Tidak.

---

### Reverse Engineering .IPA dan .APK

File `.ipa` aplikasi dianalisis menggunakan pendekatan statis dengan toolset standar:

```
unzip app.ipa -d extracted/
cd extracted/Payload/AppName.app/
strings Frameworks/App.framework/App | grep -Ei 'http://|https://'
```

![](Screenshot-2025-07-07-231949.png)

Ditemukan bahwa domain API endpoint hardcoded di dalam binary Flutter adalah **sama persis** dengan yang digunakan versi Android:

```
strings app_dec/lib/arm64-v8a/libapp.so | grep -Ei 'http://|https://'
```

![](Screenshot-2025-07-07-233728.png)

Struktur payload dan format request juga identik. Dari string yang diekstrak dari *snapshot* Dart, tidak ditemukan percabangan seperti `Platform.isIOS` yang mengubah cara request dibuat.

Salah satu request yang dikirim oleh aplikasi Android ke backend:

```
POST /mobile/gal2/user HTTP/2
Host: <redacted>
User-Agent: Dart/3.8 (dart:io)
Authorization: Bearer <token>
Content-Type: application/json
```

Payload:

```
{
  "email": "example@gmail.com",
  "first_name": "pentestingididdaaaaa",
  "phone": "88XXXXXXXXXXX",
  ...
}
```

![](Screenshot-2025-07-07-234616.png)

> **Catatan:** `User-Agent`-nya hanya `Dart/3.8 (dart:io)`, tanpa informasi platform, build, atau tanda tangan aplikasi. Header tambahan seperti `X-Platform`, `X-App-Version`, atau `X-Signature` juga tidak ada.

---

## Implikasi Keamanan: Cross-Platform Attack Inheritance

### Reuse = Inheritance (Kerentanan)

Karena backend tidak memfilter request berdasarkan asal platform, maka:

- **Kerentanan yang ditemukan di Android langsung dapat dicoba via iOS**
- **Token reuse antar platform dimungkinkan** (jika tidak ada scoping platform di payload atau header)
- **Rate limiting & abuse protection dapat dilewati** jika diimplementasikan secara global

Contoh eksploitasi:

1. Attacker menggunakan emulator Android untuk mendapatkan access token.
2. Token digunakan dalam HTTP request dari Postman/cURL ke endpoint yang ditargetkan.
3. Server menerima permintaan tanpa membedakan apakah request berasal dari aplikasi resmi Android, iOS, atau dari tool penyerang.

---

## Friksi antara Reusability dan Trust Boundary

Penggunaan backend API shared memang efisien, namun berisiko jika:

- Token tidak dibatasi berdasarkan platform asal
- Tidak ada validasi `User-Agent`, `X-Platform`, atau signed metadata
- Tidak ada pembedaan antara iOS/Android dalam rate limit bucket

Sistem yang lebih *secure-by-design* bisa menerapkan kontrol berikut:

| Aspek | Implementasi Aman |
| --- | --- |
| Platform Identification | Header `X-Platform: iOS` + validation |
| Scoped Token | Token hanya valid untuk platform asal |
| Platform-Specific Abuse Control | Rate limit bucket per-platform |
| Signed Request Payload | HMAC(payload + timestamp + platform) |
| App Integrity | Token attestasi Play Integrity (Android) / App Attest (iOS) diverifikasi server |

Perlu dicatat, header seperti `X-Platform` dan secret HMAC yang ditanam di aplikasi tetap bisa diekstrak lewat reverse engineering, persis seperti yang kami lakukan di atas. Kontrol-kontrol ini menaikkan biaya serangan, tapi bukan pengganti otorisasi di sisi server. Yang paling kuat adalah attestasi yang diverifikasi server, dipadukan dengan validasi otorisasi di setiap endpoint.

---

## Rekomendasi Implementatif

Berikut praktik baik yang bisa diadopsi developer dan architect API mobile:

1. **Platform Scoping in Token Payload**

   ```
   {
     "sub": "user123",
     "platform": "ios",
     "iat": 1723030021
   }
   ```
2. **Signed Requests**

   - Gunakan secret per platform (`ios_secret`, `android_secret`)
   - Tandatangani permintaan dengan metode seperti:

     `X-Signature: HMAC_SHA256(body + timestamp, ios_secret)`

   - Ingat, secret yang ditanam di aplikasi bisa diekstrak. Lindungi dengan obfuscation dan rotasi, tapi jangan jadikan satu-satunya kontrol.
3. **Validate Device Context**

   - Gunakan attestasi resmi platform, yaitu **Play Integrity API** di Android dan **App Attest** (DeviceCheck) di iOS, lalu verifikasi token attestasinya di server.
4. **Log & Audit Platform Source**

   - Catat semua permintaan berdasarkan platform → audit abuse pattern lintas platform.

---

## Catatan Penutup

Praktik *code reuse* di sisi frontend dan backend memang mempercepat siklus pengembangan. Tapi dalam security, **reusability tidak boleh berarti turunnya trust boundary**.

Tanpa isolasi platform di backend API, seluruh kerentanan pada satu platform akan diwariskan begitu saja ke platform lainnya. Dalam era di mana banyak aplikasi hanya satu klik dari reverse engineering, tidak ada alasan lagi untuk mengabaikan platform segregation sebagai bagian penting dari *secure mobile architecture*.

---

### Referensi

- [OWASP Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)
- [OWASP Top 10 2021 – A04: Insecure Design](https://owasp.org/Top10/A04_2021-Insecure_Design/)
- [Play Integrity API](https://developer.android.com/google/play/integrity)
- [App Attest (Apple Developer)](https://developer.apple.com/documentation/devicecheck/establishing-your-app-s-integrity)

---

> *Artikel ini adalah bagian dari seri “Mobile Attack Surfaces” oleh Tegalsec. Semua domain dan nama aplikasi telah disamarkan untuk menjaga kerahasiaan hasil uji penetrasi internal.*

---
