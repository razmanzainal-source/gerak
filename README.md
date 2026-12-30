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
- Kisah pencipta (Razman Zainal, 42, 18 tahun programmer): berat badan & diet ketat → kitaran tabiat lama → serangan panik, GERD, gastrik, gangguan kebimbangan dan ~6 bulan sukar tidur berbaring → keluarga & peluang kedua → bantuan perubatan, langkah kecil (berjalan/senaman ringan → larian & kekuatan), pemulihan ~1 tahun, marathon penuh 2026. Pencapaian terpenting: mendapat semula kualiti hidup.
- **Keluarga — Untuk Mereka yang Kita Sayangi:** foto peribadi Razman bersama keluarga memandang matahari terbenam di pantai (`story-family-sunset.webp`), siluet asal dikekalkan, metadata dibuang.
- **Perjalanan dalam angka:** perbandingan 2020 (186.68 km, 40 aktiviti, 24.33 jam, 7:49/km) vs 2026 sehingga 30 Dis (2,335 km, 303 aktiviti, 211j 47m, 5:26/km), nota 2021 sebagai permulaan perjalanan berterusan, bar chart, milestone COROS (12,721 km kumulatif, 42.20 km larian terpanjang, marathon 4:16:10 pada 29 Ogos 2026), dan tangkapan skrin sumber COROS yang dilabel jelas sebagai rekod pihak ketiga (bukan jana GERAK).
- **Gaya Hidup Sebenar, Bukan Kesempurnaan:** galeri 4 hidangan harian sebenar (salmon/telur/nasi/ikan bilis/timun; ikan/telur/nasi/kobis; nasi goreng daging/telur; nasi goreng ayam/nanas/telur) + rekod kekuatan peribadi COROS 29 Dis 2026 (24 set, 283 ulangan, 1:11:33) dengan penafian bahagian peribadi bukan cadangan universal.
- **Falsafah GERAK:** “Secanggih mana pun teknologi, perubahan tetap bermula daripada tindakan kita sendiri.” + kumpulan sasaran orang biasa, tiada shaming, dan peringatan GERAK bukan pengganti rawatan perubatan.
- **Kenapa GERAK dibina:** pengalaman hidup + 18 tahun pembangunan perisian + bantuan AI; kawan & pengikut media sosial minta bimbingan tetapi masa terhad → GERAK sebagai cara praktikal; mesej teras “GERAK bukan punca perjalanan perubahan saya. GERAK lahir daripada perjalanan itu.”
- Kongsi Kad / Share Studio: tiga templat pemakanan (Editorial, Performance, Minimal) dan 12 templat poster aktiviti, format 4:5/1:1/9:16/16:9, eksport 1080 px, logo GERAK sahaja tanpa watermark; galeri enam kad sampel sebenar (WebP) dengan lightbox.
- Galeri: tangkapan skrin baharu daripada peranti — AI Food Scan (Nasi Kandar 792 kcal, Roti Canai 663 kcal) dan Rekod GPS (pilihan aktiviti Walking/Running/Hiking/Cycling). Tangkapan skrin lama kad kongsi (tagline lama) telah dibuang; sampel kad kongsi terkini berada di bahagian Kongsi Kad. Semua tangkapan skrin aplikasi dalam galeri ialah data demonstrasi sintetik; rekod peribadi COROS dalam bahagian Perjalanan/Gaya Hidup dilabel berasingan.
- **Arkib fizikal:** kolaj 82 kg → 62 kg yang dibekalkan **tidak digunakan** di halaman utama kerana halaman ini memberi fokus kepada kualiti hidup, bukan perbandingan berat badan; fail sumber kekal di folder muat turun jika pemilik mahu arkib sekunder kemudian.
- Manfaat sebelum ciri: GPS luar talian, latihan kekuatan, tidur & rehat, ketenangan minda, AI Food Scan (dengan pendedahan anggaran AI).
- Tiga Tonggak, bento ciri aplikasi, Telegram Coach Connect (termasuk penafian tiada coaching peribadi).
- Semua tangkapan skrin promosi ialah **mod gelap** daripada aplikasi sebenar dengan data demonstrasi sintetik (`tool/screenshots/dark_web` dalam repo aplikasi; tiada nombor telefon sebenar).
- Free vs Pro: Free ialah percuma selamanya (bukan percubaan); Pro **harga pengenalan RM9.90**, sekali bayar, tiada langganan, tiada coaching wajib.
- Privasi jujur: teras luar talian vs ciri yang memerlukan internet.
- 13 FAQ dwibahasa, panel ketersediaan **Kini di App Store / Available now on the App Store** dengan pautan App Store sebenar dan **Google Play · Akan datang / coming soon**, pautan undang-undang.
- Semua kandungan baharu dwibahasa (BM lalai + `data-en`), tiada analitik/pelacak. Foto keluarga & makanan baharu ditukar ke WebP tanpa EXIF/GPS metadata.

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

## Perlu pengesahan pemilik sebelum publication seterusnya

- **Persetujuan keluarga:** foto `story-family-sunset.webp` (Razman bersama keluarga) memerlukan pengesahan persetujuan keluarga sebelum diterbitkan; sila sahkan juga sama ada nama/umur anak boleh disebut (halaman hanya menyebut “keluarga”).
- **Fakta perjalanan:** semak semula ayat kisah (berat ~30 kg turun naik, serangan panik pertama, GERD/gastrik/gangguan kebimbangan, ~6 bulan sukar tidur berbaring, pemulihan ~1 tahun, marathon 2026) supaya kekal tepat dan tidak keterlaluan.
- **Angka COROS:** 2020 (186.68 km, 40, 24.33 j, 7:49/km), 2026 sehingga 30 Dis (2,335 km, 303, 211j 47m, 5:26/km), 12,721 km kumulatif, 42.20 km larian terpanjang, 4:16:10 marathon 29 Ogos 2026 — disemak daripada tangkapan skrin yang dibekalkan; pastikan tarikh “sehingga 30 Disember 2026” dikemas kini jika halaman diterbitkan kemudian.
- **Rekod latihan kekuatan:** 24 set, 283 ulangan, 1:11:33 pada 29 Dis 2026 — disemak daripada tangkapan skrin COROS; kekalkan label “rekod peribadi, bukan rutin cadangan”.
- **Hidangan:** pilih 4 foto (salmon/telur/nasi/ikan bilis/timun; ikan/telur/nasi/kobis; nasi goreng daging/telur; nasi goreng ayam/nanas/telur). Pastikan kapsyen hidangan sepadan dengan apa yang pemilik mahu nyatakan; bahagian bukan cadangan universal.
- **Kolaj 82 kg → 62 kg:** sengaja tidak digunakan di halaman utama; tersimpan sebagai sumber luaran jika pemilik mahu arkib sekunder kemudian.
