---
title: Belajar Membuat Hash Menggunakan Python
date: '2020-05-02T23:51:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /belajar-membuat-algoritma-hash-menggunakan-python/
author: Danang Avan Maulana
categories:
- Python
tags: []
description: Cara membuat hash MD5, SHA-2, SHA-3, dan BLAKE2 dengan modul hashlib di Python, untuk teks maupun file, plus kapan hash cocok dan tidak cocok untuk password.
wp_id: 2655
authors:
- dalpan
---

**Fungsi hash** adalah algoritma yang mengubah data apa pun (huruf, angka, atau file) menjadi nilai dengan panjang tetap, disebut *hash* atau *digest*. Fungsi hash bersifat **satu arah** (*one-way function*): dari hash tidak bisa dihitung balik data aslinya.

Perlu dibedakan, hash **bukan enkripsi**. Enkripsi dirancang agar bisa didekripsi dengan kunci, sedangkan hash memang tidak untuk dikembalikan. Hash juga berbeda dengan *encoding* seperti Base64, yang bisa didekode siapa saja.

Fungsi hash dipakai antara lain untuk memeriksa integritas file (memastikan file tidak berubah), tanda tangan digital, dan sebagai bahan penyimpanan password. Algoritma yang umum dikenal antara lain MD5, keluarga SHA-2, SHA-3, dan BLAKE2.

[![](python-hash-tegal1337-7cacdc.png)](python-hash-tegal1337-7cacdc.png)

Di sini saya tidak membahas teori hash lebih jauh, melainkan cara membuatnya dengan Python. Kita memakai modul bawaan `hashlib`.

```python
import hashlib

# ubah teks menjadi bytes dengan encoding UTF-8
message = "Some text to hash".encode()
```

## MD5

```python
# hash dengan MD5 (tidak dianjurkan untuk keamanan)
print("MD5:", hashlib.md5(message).hexdigest())
```

Output:

```text
MD5: 3eecc85e6440899b28a9ea6d8369f01c
```

MD5 sudah **rusak secara kriptografis**: dua data berbeda dengan hash yang sama (*collision*) bisa dibuat dengan mudah. MD5 masih boleh dipakai untuk keperluan non-keamanan, misalnya *checksum* sederhana, tapi jangan untuk tanda tangan digital atau password.

## SHA-2

```python
# hash dengan SHA-2 (SHA-256 & SHA-512)
print("SHA-256:", hashlib.sha256(message).hexdigest())
print("SHA-512:", hashlib.sha512(message).hexdigest())
```

Output:

```text
SHA-256: 7a86e0e93e6aa6cf49f19368ca7242e24640a988ac8e5508dfcede39fa53faa2
SHA-512: 96fa772f72678c85bbd5d23b66d51d50f8f9824a0aba0ded624ab61fe8b602bf4e3611075fe13595d3e74c63c59f7d79241acc97888e9a7a5c791159c85c3ccd
```

SHA-2 adalah keluarga fungsi hash yang terdiri dari SHA-224, SHA-256, SHA-384, dan SHA-512 (ditambah varian SHA-512/224 dan SHA-512/256). Di Python juga tersedia `hashlib.sha224()` dan `hashlib.sha384()`, tapi yang paling sering dipakai adalah SHA-256 dan SHA-512.

SHA-2 (*Secure Hash Algorithm 2*) adalah penerus SHA-1. SHA-1 sudah dianggap tidak aman karena *collision*-nya sudah berhasil dibuat secara praktis. SHA-2 menghasilkan hash yang lebih panjang dan sampai sekarang masih dianggap aman serta dipakai luas.

## SHA-3

Karena desain SHA-2 mirip dengan SHA-1, NIST menyiapkan **SHA-3** sebagai cadangan. SHA-3 memakai konstruksi yang sama sekali berbeda (*sponge function*, dari algoritma Keccak).

```python
# hash dengan SHA-3
print("SHA-3-256:", hashlib.sha3_256(message).hexdigest())
print("SHA-3-512:", hashlib.sha3_512(message).hexdigest())
```

Output:

```text
SHA-3-256: d7007c1cd52f8168f22fa25ef011a5b3644bcb437efa46de34761d3340187609
SHA-3-512: de6b4c8f7d4fd608987c123122bcc63081372d09b4bc14955bfc828335dec1246b5c6633c5b1c87d2ad2b777d713d7777819263e7ad675a3743bf2a35bc699d0
```

## Apa yang membuat fungsi hash aman?

Fungsi hash kriptografis yang baik punya beberapa sifat, salah satunya [collision resistance](https://en.wikipedia.org/wiki/Collision_resistance): sangat sulit menemukan dua pesan berbeda yang menghasilkan hash yang sama. Selain itu, dari sebuah hash juga harus sangat sulit menemukan pesan yang menghasilkannya (*preimage resistance*).

## BLAKE2

**BLAKE2** dirancang agar cepat sekaligus aman. Menurut pembuatnya, BLAKE2 lebih cepat dari MD5, SHA-1, SHA-2, dan SHA-3 di prosesor modern, dengan tingkat keamanan setara SHA-3. BLAKE2 juga sudah didukung oleh banyak pustaka kriptografi seperti OpenSSL dan libsodium.

```python
# BLAKE2s: dioptimalkan untuk prosesor 8 sampai 32-bit, hash 256-bit
print("BLAKE2s:", hashlib.blake2s(message).hexdigest())
# BLAKE2b: dioptimalkan untuk prosesor 64-bit, hash 512-bit
print("BLAKE2b:", hashlib.blake2b(message).hexdigest())
```

Output:

```text
BLAKE2s: 6889074426b5454d751547cd33ca4c64cd693f86ce69be5c951223f3af845786
BLAKE2b: 13e2ca8f6a282f27b2022dde683490b1085b3e16a98ee77b44b25bc84a0366afe8d70a4aa47dd10e064f1f772573513d64d56e5ef646fb935c040b32f67e5ab2
```

## Contoh: hash teks

```python
import hashlib

message = "Tuliskan sesuatu".encode()

print("MD5:", hashlib.md5(message).hexdigest())
print("SHA-256:", hashlib.sha256(message).hexdigest())
print("SHA-512:", hashlib.sha512(message).hexdigest())
print("SHA-3-256:", hashlib.sha3_256(message).hexdigest())
print("SHA-3-512:", hashlib.sha3_512(message).hexdigest())
print("BLAKE2s:", hashlib.blake2s(message).hexdigest())
print("BLAKE2b:", hashlib.blake2b(message).hexdigest())
```

## Contoh: hash file

Untuk file, sebaiknya baca per potongan dan masukkan ke objek hash dengan `update()`, supaya file besar tidak perlu dimuat seluruhnya ke memori:

```python
import hashlib
import sys

ALGORITMA = ["md5", "sha256", "sha512", "sha3_256", "sha3_512", "blake2s", "blake2b"]

def hash_file(path):
    hashes = {name: hashlib.new(name) for name in ALGORITMA}
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            for h in hashes.values():
                h.update(chunk)
    return {name: h.hexdigest() for name, h in hashes.items()}

if __name__ == "__main__":
    for name, digest in hash_file(sys.argv[1]).items():
        print(f"{name}: {digest}")
```

Jalankan dengan `python3 hashfile.py namafile`.

## Catatan untuk password

Fungsi hash cepat seperti MD5, SHA-2, SHA-3, atau BLAKE2 **tidak cocok** untuk menyimpan password secara langsung. Karena cepat, penyerang bisa mencoba miliaran tebakan per detik dengan GPU. Untuk password, gunakan fungsi yang memang dirancang lambat dan memakai *salt*, seperti **Argon2**, **bcrypt**, atau **scrypt**. Di Python, `hashlib.scrypt()` sudah tersedia, atau gunakan pustaka seperti `argon2-cffi` dan `bcrypt`.

Referensi:

- "Hashing Algorithms in Python using hashlib", The Python Code
- "Perbedaan Encoding, Enkripsi, dan Hash", @ramdanur di Medium
