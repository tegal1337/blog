---
title: Tutorial Membuat Program XSS Scanner Menggunakan Python
date: '2019-11-20T18:50:00+07:00'
lastmod: '2026-12-14T03:00:00+07:00'
url: /tutorial-membuat-program-xss-scanner-menggunakan-python/
author: Danang Avan Maulana
categories:
- Python
- Tools
- Tutorials
- XSS
tags: []
description: Membuat XSS scanner sederhana dengan Python, requests, dan BeautifulSoup untuk mendeteksi reflected XSS pada form HTML, beserta keterbatasannya.
wp_id: 2669
authors:
- dalpan
---

[![](xss-a475e2.jpg)](xss-a475e2.jpg)

Halo, sobat bounty hunter. Setelah memahami [apa itu XSS](/mengenal-xss-cross-site-scripting-tegal1337/), kali ini saya membahas cara membuat program **XSS scanner** sederhana dengan Python.

> **Penting:** jalankan scanner ini hanya ke aplikasi milik sendiri atau target yang sudah memberi izin.

Pertama, instal library yang dibutuhkan:

```bash
pip3 install requests beautifulsoup4
```

Lalu impor modul-modulnya:

```python
import requests
from pprint import pprint
from bs4 import BeautifulSoup as bs
from urllib.parse import urljoin
```

Kerentanan XSS biasanya ada di input dan form, jadi scanner kita akan mengisi setiap form dengan kode JavaScript, lalu memeriksa apakah kode itu muncul kembali apa adanya di respons. Pertama, buat fungsi untuk mengambil semua form dari sebuah halaman:

```python
def get_all_forms(url):
    soup = bs(requests.get(url).content, "html.parser")
    return soup.find_all("form")
```

Fungsi ini mengembalikan form dalam bentuk objek BeautifulSoup. Selanjutnya kita perlu mengekstrak detail setiap form: atribut `action`, `method`, dan semua input-nya.

```python
def get_form_details(form):
    details = {}
    # action bisa kosong; jika kosong, form dikirim ke URL halaman itu sendiri
    action = (form.attrs.get("action") or "").lower()
    method = form.attrs.get("method", "get").lower()

    inputs = []
    for input_tag in form.find_all("input"):
        input_type = input_tag.attrs.get("type", "text")
        input_name = input_tag.attrs.get("name")
        inputs.append({"type": input_type, "name": input_name})

    details["action"] = action
    details["method"] = method
    details["inputs"] = inputs
    return details
```

Setelah mendapat detail form, buat fungsi untuk mengirim form tersebut dengan nilai tertentu:

```python
def submit_form(form_details, url, value):
    target_url = urljoin(url, form_details["action"])
    data = {}
    for input in form_details["inputs"]:
        if input["type"] in ("text", "search"):
            input["value"] = value
        input_name = input.get("name")
        input_value = input.get("value")
        if input_name and input_value:
            data[input_name] = input_value

    if form_details["method"] == "post":
        return requests.post(target_url, data=data)
    return requests.get(target_url, params=data)
```

Fungsi di atas menerima `form_details` (hasil dari `get_form_details()`), mengisi input bertipe `text` dan `search` dengan payload, lalu mengirim form memakai `requests.get()` atau `requests.post()` sesuai method form-nya.

Sekarang gabungkan semuanya:

```python
def scan_xss(url):
    forms = get_all_forms(url)
    print(f"[+] Detected {len(forms)} forms on {url}.")
    js_script = "<Script>alert('hi')</scripT>"
    is_vulnerable = False

    for form in forms:
        form_details = get_form_details(form)
        content = submit_form(form_details, url, js_script).content.decode()
        if js_script in content:
            print(f"[+] XSS Detected on {url}")
            print("[*] Form details:")
            pprint(form_details)
            is_vulnerable = True
    return is_vulnerable
```

Cara kerja fungsi ini:

- Mengambil semua form HTML dari URL target, lalu mencetak jumlah form yang ditemukan.
- Mengirim setiap form dengan payload JavaScript.
- Jika payload muncul utuh di respons, form tersebut kemungkinan rentan reflected XSS.

Mari kita coba ke lab lokal, misalnya file `form.php` dari artikel [Mengenal XSS](/mengenal-xss-cross-site-scripting-tegal1337/) yang dijalankan dengan `php -S localhost:8000`:

```python
if __name__ == "__main__":
    url = "http://localhost:8000/form.php"
    print(scan_xss(url))
```

Hasilnya seperti gambar di bawah ini:

[![](xss-result-9af1e1.png)](xss-result-9af1e1.png)

**Keterbatasan scanner ini:** hanya mendeteksi *reflected* XSS di form, hanya mengisi `<input>` bertipe text/search (bukan `textarea` atau parameter URL), dan tidak mendeteksi *stored* XSS, *DOM-based* XSS, maupun payload yang dimodifikasi sebagian oleh filter. Hasilnya tetap perlu diverifikasi manual.

Terima kasih untuk The Python Code sebagai referensi kodenya. Semoga bermanfaat.
