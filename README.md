# GERAK — Laman rasmi

Laman pendaratan rasmi untuk **GERAK**, aplikasi kecergasan dan kesejahteraan luar talian oleh Razman Zainal.

**Setiap Gerak Bermakna. / Every Move Matters.**  
**Selamat tinggal zon selesa. / Goodbye, comfort zone.**

- URL: <https://razmanzainal-source.github.io/gerak/>
- Bahasa: BM (lalai) + EN, tersimpan secara setempat melalui `localStorage`
- Tiada analitik, tiada pengiklanan, tiada skrip pihak ketiga, tiada permintaan rangkaian selain fail di laman ini

## Struktur

```text
index.html                 Halaman tunggal (BM lalai, teks EN melalui atribut data-en)
css/styles.css             Gaya, tipografi, susun atur responsif, mod gerak dikurangkan
js/main.js                 Togol bahasa, menu mudah alih, lightbox, galeri, FAQ, animasi reveal
assets/fonts/              Sora + Plus Jakarta Sans (fail woff2 variable, lesen OFL disertakan)
assets/images/             Tangkapan skrin aplikasi mod gelap, sampel kad kongsi (share-*.webp), foto peribadi, logo, og-image.jpg
favicon.png                Ikon pelayar
apple-touch-icon.png       Ikon iOS
.nojekyll                  Mematikan pemprosesan Jekyll GitHub Pages
```

## Pratonton setempat

```sh
python3 -m http.server 8000
# buka http://127.0.0.1:8000/
```

Tiada langkah binaan diperlukan — ini laman statik.

## Kandungan utama

- Hero berpusatkan manusia: *Tak perlu menjadi atlet untuk mula hidup lebih sihat.*
- Kisah pencipta (Razman Zainal): 105kg → perubahan gaya hidup → larian jarak jauh & marathon, 18 tahun programmer, GERAK dibina dengan bantuan alat AI.
- Pencapaian peribadi: poster 42K Sepang District Run (4:16:10) dan Morning Run 21.09 km, dengan statistik sesi sebenar dalam BM/EN.
- Kongsi Kad / Share Studio: tiga templat pemakanan (Editorial, Performance, Minimal) dan 12 templat poster aktiviti, format 4:5/1:1/9:16/16:9, eksport 1080 px, logo GERAK sahaja tanpa watermark; galeri enam kad sampel sebenar (WebP) dengan lightbox.
- Galeri: ditambah tangkapan skrin baharu daripada peranti — AI Food Scan (Nasi Kandar 792 kcal, Roti Canai 663 kcal) dan Rekod GPS (pilihan aktiviti Walking/Running/Hiking/Cycling). Tangkapan skrin lama kad kongsi (tagline lama) telah dibuang; sampel kad kongsi terkini berada di bahagian Kongsi Kad.
- Manfaat sebelum ciri: GPS luar talian, latihan kekuatan, tidur & rehat, ketenangan minda, AI Food Scan (dengan pendedahan anggaran AI).
- Tiga Tonggak, bento ciri aplikasi, Telegram Coach Connect (termasuk penafian tiada coaching peribadi).
- Semua tangkapan skrin promosi ialah **mod gelap** daripada aplikasi sebenar dengan data demonstrasi sintetik (`tool/screenshots/dark_web` dalam repo aplikasi; tiada nombor telefon sebenar).
- Free vs Pro: Free ialah percuma selamanya (bukan percubaan); Pro **harga pengenalan RM9.90**, sekali bayar, tiada langganan, tiada coaching wajib.
- Privasi jujur: teras luar talian vs ciri yang memerlukan internet.
- 13 FAQ dwibahasa, panel ketersediaan **Kini di App Store / Available now on the App Store** dengan pautan App Store sebenar dan **Google Play · Akan datang / coming soon**, pautan undang-undang.

## Mengemas kini teks dua bahasa

- Teks BM ialah kandungan asal elemen.
- Teks EN disimpan dalam atribut `data-en` (HTML) atau `data-en-alt` / `data-en-aria-label` (atribut).
- Tajuk halaman dan meta diterangkan dalam objek `MS` / `EN` di `js/main.js`.

## Pautan penting

- Dasar Privasi: <https://razmanzainal-source.github.io/gerak-legal/privacy/>
- Terma Penggunaan: <https://razmanzainal-source.github.io/gerak-legal/terms/>
- Penafian Kesihatan: <https://razmanzainal-source.github.io/gerak-legal/health-disclaimer/>
- Sokongan: <https://razmanzainal-source.github.io/gerak-legal/support/>
- E-mel: <mailto:razmanzainal@gmail.com>

## Nota

- GERAK bukan peranti perubatan, bukan diagnosis dan bukan pengganti nasihat profesional.
- GERAK tidak menyediakan jurulatih peribadi; perkhidmatan coaching tidak disertakan dengan GERAK Pro.
- Harga: GERAK Free **RM0**; GERAK Pro **harga pengenalan RM9.90** (sekali bayar, MYR untuk Malaysia; harga kedai aplikasi mungkin berbeza mengikut wilayah). Tiada langganan.
- Lesen fon: lihat `assets/fonts/OFL-*.txt` (SIL Open Font License 1.1).
