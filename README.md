# DirectTo Focus - Chrome Extension

Chrome Extension Manifest V3 yang menyematkan (embed) URL target pilihan Anda ke dalam halaman Tab Baru (New Tab) menggunakan `<iframe>`, tetapi dengan cerdas mempertahankan fokus kursor pengetikan pada **URL Bar / Omnibox** browser. Saat pertama kali digunakan, pengguna dipersilakan mengisi URL target terlebih dahulu sebelum halaman disematkan.

## Fitur Utama

- **URL Bar Focus**: Mengizinkan pengguna untuk langsung mengetik pencarian Google atau mengetik URL lain sesaat setelah membuka Tab Baru.
- **Dynamic Target URL**: Mengubah halaman target secara dinamis langsung dari menu Popup pengaturan ekstensi atau layar onboarding awal (misalnya diisi dengan Notion, Google Calendar, bookmark manager pilihan Anda, dll).
- **Anti-Iframe Bypass**: Memanfaatkan API `declarativeNetRequest` di service worker latar belakang untuk menghapus header pemblokiran iframe seperti `X-Frame-Options` dan `Content-Security-Policy` sehingga halaman target dapat dimuat dengan sempurna.

## Struktur Folder

```text
directto/
├── manifest.json         # Konfigurasi Manifest V3
├── background.js        # Service Worker (Bypass header anti-iframe)
├── newtab/
│   ├── newtab.html       # Struktur halaman Tab Baru dengan Fullscreen Iframe
│   └── newtab.js         # Logika pemuatan URL target dari storage
├── popup/
│   ├── popup.html       # Antarmuka pengaturan URL dinamis
│   ├── popup.js         # Menyimpan preferensi URL ke sync storage
│   └── popup.css        # Tampilan popup modern (Dark mode & Clean design)
├── PLAN.md              # Rencana perancangan proyek awal
└── README.md            # Dokumentasi ini
```

## Cara Instalasi & Penggunaan

### 1. Memuat Ekstensi ke Google Chrome
1. Buka browser Google Chrome.
2. Akses halaman manajemen ekstensi dengan mengetik `chrome://extensions/` di address bar.
3. Aktifkan **Developer mode** di pojok kanan atas.
4. Klik tombol **Load unpacked** di pojok kiri atas.
5. Pilih folder `/Users/edwinsamodra/Code/directto` tempat kode ini berada.

### 2. Konfigurasi "On Startup" Agar Fokus Bekerja Saat Pertama Kali Chrome Dibuka
Google Chrome secara default memindahkan fokus kursor ke halaman web jika menggunakan pengaturan "Open a specific page". Agar kursor tetap aktif di URL Bar ketika Chrome pertama kali dibuka, ikuti langkah berikut:
1. Masuk ke **Settings (Setelan)** Chrome.
2. Pilih menu **On startup (Saat mulai)** di bilah kiri.
3. Pilih opsi **Open the New Tab page (Buka halaman tab baru)**.

### 3. Mengubah Target URL
1. Sematkan (Pin) ikon **DirectTo Focus** di toolbar Chrome Anda melalui menu puzzle ekstensi.
2. Klik ikon ekstensi untuk membuka Popup.
3. Ubah kolom target URL sesuai keinginan Anda (misalnya ke `https://notion.so` atau `https://keep.google.com`).
4. Klik **Save Settings**.

## Pemantauan Penggunaan Resource (Resource Usage)

Untuk memantau penggunaan memori (RAM), CPU, dan jaringan oleh ekstensi ini secara langsung:
1. Tekan tombol **`Search + Esc`** (pada ChromeOS/Chromebook) atau buka menu tiga titik Chrome -> **More Tools** -> **Task Manager**.
2. Cari proses bernama **Extension: DirectTo Focus**.
3. Di sana Anda dapat melihat detail pemakaian memori, penggunaan CPU, dan transfer data jaringan secara real-time.
