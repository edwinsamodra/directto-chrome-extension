# PLAN.md - Dynamic URL Auto-Open & Instant Focus Chrome Extension

Extension ini dirancang untuk membuka URL target (secara default `https://app.raindrop.io/`, dapat diubah secara dinamis) dan secara otomatis memfokuskan typing cursor (kursor ketik) ke kolom pencarian/input segera setelah halaman selesai dimuat.

---

## 🎯 Tujuan Fitur

1. **Auto-Open URL Target**:
   - Membuka halaman target ketika ikon extension diklik atau melalui shortcut keyboard (misalnya `Alt+Shift+R`).
   - URL target disimpan di `chrome.storage.sync` sehingga pengguna dapat mengganti URL kapan saja (misal `app.raindrop.io`, `notion.so`, `google.com`, dll.).

2. **Instant Focus Typing Cursor**:
   - Menangani aplikasi Single Page Application (SPA) seperti Raindrop.io di mana input box dirender secara asinkron oleh JavaScript.
   - Menggunakan `MutationObserver` untuk mendeteksi munculnya elemen input/search.
   - Mengaktifkan `focus()` & `select()` otomatis pada elemen target sehingga pengguna bisa langsung mengetik tanpa mengeklik tetikus (mouse).

---

## 🏗️ Struktur Proyek

```text
directto/
├── manifest.json         # Manifest V3 Configuration
├── background.js        # Background Service Worker (Shortcut & Tab Management)
├── content.js           # Content Script (DOM Detection & Auto-Focus Logic)
├── popup/
│   ├── popup.html       # Dynamic Settings UI
│   ├── popup.js         # Settings Management Logic
│   └── popup.css        # Premium UI Styling
├── icons/               # Extension Icons (16, 48, 128 px)
└── PLAN.md              # File Perencanaan Proyek
```

---

## 📄 Detail Komponen

### 1. `manifest.json`
- **Manifest Version**: `3`
- **Permissions**: `storage`, `activeTab`, `scripting`
- **Host Permissions**: `<all_urls>`
- **Background**: `service_worker: "background.js"`
- **Content Scripts**: Injeksi `content.js` ke URL yang dikonfigurasi.
- **Commands**: Shortcut keyboard kustom untuk membuka URL.

### 2. `background.js`
- Menangani event `chrome.action.onClicked` dan `chrome.commands.onCommand`.
- Membaca URL target dari `chrome.storage.sync`.
- Membuka tab baru / memperbarui tab aktif mengarah ke URL target.

### 3. `content.js`
- Berjalan di halaman target saat dimuat (`document_end`).
- Algoritma Pencarian Input:
  1. Cek kustom CSS Selector pengguna jika ada.
  2. Fallback selector umum: `input[type="search"]`, `input[type="text"]`, `textarea`, `[contenteditable="true"]`, atau class pencarian Raindrop (`.search-input`).
- `MutationObserver`: Mengamati perubahan DOM hingga elemen ditemukan dan difokuskan.

### 4. `popup/` (Settings UI)
- Form untuk mengubah Target URL secara dinamis.
- Field opsional untuk menentukan Custom Selector elemen input.
- Desain UI modern dengan visual yang elegan (dark mode & glassmorphic aesthetics).

---

## 🧪 Rencana Pengujian & Verifikasi

1. **Uji Raindrop.io (`app.raindrop.io`)**:
   - Buka extension -> Tekan trigger.
   - Pastikan tab terbuka dan kursor berkedip di search box.
   - Ketik kata kunci pencarian langsung tanpa klik mouse.
2. **Uji Pengaturan URL Dinamis**:
   - Ubah URL target melalui Popup ke URL lain.
   - Verifikasi bahwa extension membuka URL baru tersebut dan mengaktifkan kursor.
