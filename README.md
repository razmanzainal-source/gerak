# GERAK — Laman rasmi

Laman pendaratan rasmi untuk **GERAK**, aplikasi gaya hidup luar talian untuk orang biasa yang mahu bergerak, makan lebih sedar, berehat cukup dan mengurus tekanan — oleh Razman Zainal.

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
robots.txt                 Allow all + Sitemap production
sitemap.xml                Sitemap URL produksi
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

- Hero: *Tak perlu menjadi atlet untuk mula hidup lebih sihat.* CTA utama **Muat turun percuma** → App Store; CTA kedua **Baca kisah saya** → `#kisah`; trust indicators: Percuma untuk mula, Tanpa akaun GERAK, Tiada iklan, Offline-first, BM + EN; label terapung **Enam tahun membina semula kehidupan.**
- Navigasi desktop dipermudah: Kisah, Perjalanan, Manfaat, Coach Connect, Free + Pro, FAQ (pautan Gaya Hidup, Dalam App, Galeri, Mulakan Kecil kekal di footer/kontekstual). CTA muat turun mudah alih *sticky* (disembunyikan bila lightbox dibuka).
- Kisah pencipta (Razman Zainal, 42, 18 tahun programmer) dalam gaya orang pertama: berat badan & diet ketat (~30 kg turun naik) → tabiat lama (merokok/vape berlebihan, tidur tidak teratur, makanan diproses, tekanan kerja, kurang aktiviti) → serangan panik, GERD, gastrik, gangguan kebimbangan & ~6 bulan sukar tidur berbaring → keluarga/anak-anak & peluang kedua daripada Allah → bantuan perubatan + ilmu + langkah kecil (berjalan/senaman ringan → larian & kekuatan), pemulihan ~1 tahun, marathon penuh 2026. Pencapaian terbesar: kembali mampu menikmati kehidupan seperti biasa. Terminologi lama “Razman 1.0/2.0 turbo” dibuang; imej arkib `story-transformation-clean.webp` dicrop untuk buang label lama.
- **Keluarga — Untuk Mereka yang Kita Sayangi:** foto peribadi Razman bersama keluarga memandang matahari terbenam di pantai (`story-family-sunset.webp`), siluet asal dikekalkan, metadata dibuang.
- **Perjalanan dalam angka:** mesej “Saya tidak bermula dengan marathon…” + perbandingan 2020 (186.68 km, 40 aktiviti, 24.33 jam, 7:49/km) vs 2026 sehingga 30 Dis (2,335 km, 303 aktiviti, 211j 47m, 5:26/km), nota 2021 sebagai permulaan perjalanan berterusan, bar chart, milestone COROS (12,721 km kumulatif, 42.20 km larian terpanjang, marathon 4:16:10 pada 29 Ogos 2026), dan tangkapan skrin sumber COROS yang dilabel jelas sebagai rekod pihak ketiga (bukan jana GERAK).
- **Gaya Hidup Sebenar, Bukan Kesempurnaan:** galeri 4 hidangan harian sebenar (salmon/telur/nasi/ikan bilis/timun; ikan/telur/nasi/kobis; nasi goreng daging/telur; nasi goreng ayam/nanas/telur) + rekod kekuatan peribadi COROS 29 Dis 2026 (24 set, 283 ulangan, 1:11:33) dengan penafian bahagian peribadi bukan cadangan universal.
- **Falsafah GERAK:** “Secanggih mana pun teknologi, perubahan tetap bermula daripada tindakan kita sendiri.” + mesej tiada shaming dan peringatan GERAK bukan pengganti rawatan perubatan.
- **Tak tahu nak mula dari mana? Mulakan dengan satu GERAK.** — seksyen ringkas 4 contoh (Gerak, Makan, Rehat, Tenang) selepas Manfaat.
- **Penutup emosi:** “Perubahan tidak bermula dengan menjadi sempurna…” + CTA **Muat turun GERAK percuma** sebelum footer.
- **Kenapa GERAK dibina (dipindah sebelum Manfaat):** pengalaman hidup + 18 tahun pembangunan perisian + bantuan AI; kawan & pengikut media sosial minta bimbingan tetapi masa terhad → GERAK sebagai cara praktikal; bukan pakar perubatan/atlet elit/pempengaruh; mesej teras “GERAK bukan punca perjalanan perubahan saya. GERAK lahir daripada perjalanan itu.”
- Kongsi Kad / Share Studio: tiga templat pemakanan (Editorial, Performance, Minimal) dan 12 templat poster aktiviti, format 4:5/1:1/9:16/16:9, eksport 1080 px, logo GERAK sahaja tanpa watermark; galeri enam kad sampel sebenar (WebP) dengan lightbox.
- Galeri: tangkapan skrin baharu daripada peranti — AI Food Scan (Nasi Kandar 792 kcal, Roti Canai 663 kcal) dan Rekod GPS (pilihan aktiviti Walking/Running/Hiking/Cycling). Tangkapan skrin lama kad kongsi (tagline lama) telah dibuang; sampel kad kongsi terkini berada di bahagian Kongsi Kad. Semua tangkapan skrin aplikasi dalam galeri ialah data demonstrasi sintetik; rekod peribadi COROS dalam bahagian Perjalanan/Gaya Hidup dilabel berasingan.
- **Arkib fizikal:** kolaj 82 kg → 62 kg yang dibekalkan **tidak digunakan** di halaman utama kerana halaman ini memberi fokus kepada kualiti hidup, bukan perbandingan berat badan; fail sumber kekal di folder muat turun jika pemilik mahu arkib sekunder kemudian.
- Manfaat sebelum ciri: GPS luar talian, latihan kekuatan, tidur & rehat, ketenangan minda, AI Food Scan (dengan pendedahan anggaran AI).
- Tiga Tonggak, bento ciri aplikasi, Telegram Coach Connect (termasuk penafian tiada coaching peribadi).
- Semua tangkapan skrin promosi ialah **mod gelap** daripada aplikasi sebenar dengan data demonstrasi sintetik (`tool/screenshots/dark_web` dalam repo aplikasi; tiada nombor telefon sebenar).
- Free vs Pro: Free ialah percuma selamanya (bukan percubaan); Pro **harga pengenalan RM9.90**, sekali bayar, tiada langganan, tiada coaching wajib.
- Privasi jujur: teras luar talian vs ciri yang memerlukan internet.
- 13 FAQ dwibahasa, panel ketersediaan **Kini di App Store / Available now on the App Store** dengan pautan App Store sebenar dan **Google Play · Akan datang / coming soon**, pautan undang-undang.
- Semua kandungan dwibahasa (BM lalai + `data-en`), tiada analitik/pelacak. Foto keluarga & makanan ditukar ke WebP tanpa EXIF/GPS metadata.
- **Social preview/SEO:** `assets/images/og-image.jpg` (1200×630) dijana semula dengan latar arang gelap, logo rasmi GERAK, headline, “Gerak. Rehat. Tenang.”, “Mula percuma.” dan dua tangkapan skrin aplikasi sebenar; tiada foto keluarga atau maklumat perubatan. Meta OG/Twitter, canonical, JSON-LD, `robots.txt`, `sitemap.xml` dikemas kini.
- **Gaya hidup:** kapsyen hidangan dipendekkan; satu nota konteks bersama (bukan menu diet/cadangan bahagian universal; nilai AI ialah anggaran).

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

## Perlu pengesahan pemilik sebelum publication seterusnya (PRIVACY GATE)

> **Jangan push ke produksi sehingga persetujuan keluarga disahkan.** Baseline live `3aa7bb5` sudah memaparkan foto keluarga; perubahan tempatan belum di-push. Jika persetujuan tidak dapat disahkan, sembunyikan `.family-photo`/bahagian foto sebelum deploy.

- **Persetujuan keluarga:** foto `story-family-sunset.webp` (Razman bersama keluarga) memerlukan pengesahan persetujuan keluarga sebelum diterbitkan; sila sahkan juga sama ada nama/umur anak boleh disebut (halaman hanya menyebut “keluarga”).
- **Fakta perjalanan & kesihatan:** sahkan tabiat lama (merokok/vape berlebihan, tidur tidak teratur, makanan diproses, tekanan kerja, kurang aktiviti), berat ~30 kg turun naik, serangan panik pertama, GERD/gastrik/gangguan kebimbangan, ~6 bulan sukar tidur berbaring (subject to owner verification), pemulihan ~1 tahun, peluang kedua/Allah, dan marathon 2026 — kekal tepat, tidak keterlaluan, tiada janji penyembuhan.
- **Nama acara marathon:** “Sepang District Run” telah **dibuang** daripada halaman kerana belum disahkan dengan bukti asal; halaman hanya menyatakan marathon penuh 29 Ogos 2026, 42.20 km / 4:16:10 (COROS). Sahkan nama acara sebelum menambah semula.
- **Harga & ketersediaan:** App Store live (pautan disemak 200); GERAK Free RM0, Pro RM9.90 harga pengenalan sekali bayar; Google Play masih “akan datang”. Sahkan harga App Store semasa dan konsistensi CTA Pro (kini pautan App Store) sebelum push. Tiada perubahan konfigurasi IAP.
- **Angka COROS:** 2020 (186.68 km, 40, 24.33 j, 7:49/km), 2026 sehingga 30 Dis (2,335 km, 303, 211j 47m, 5:26/km), 12,721 km kumulatif, 42.20 km larian terpanjang, 4:16:10 marathon 29 Ogos 2026 — disemak daripada tangkapan skrin yang dibekalkan; pastikan tarikh “sehingga 30 Disember 2026” dikemas kini jika halaman diterbitkan kemudian.
- **Rekod latihan kekuatan:** 24 set, 283 ulangan, 1:11:33 pada 29 Dis 2026 — disemak daripada tangkapan skrin COROS; kekalkan label “rekod peribadi, bukan rutin cadangan”.
- **Hidangan:** pilih 4 foto (salmon/telur/nasi/ikan bilis/timun; ikan/telur/nasi/kobis; nasi goreng daging/telur; nasi goreng ayam/nanas/telur). Pastikan kapsyen hidangan sepadan dengan apa yang pemilik mahu nyatakan; bahagian bukan cadangan universal.
- **Kolaj 82 kg → 62 kg:** sengaja tidak digunakan di halaman utama; tersimpan sebagai sumber luaran jika pemilik mahu arkib sekunder kemudian.
