# GERAK — Laman rasmi

Laman pendaratan rasmi untuk **GERAK**, aplikasi kecergasan dan kesejahteraan luar talian oleh Razman Zainal.

**Setiap Gerak Bermakna. / Every Move Matters.**

- URL: <https://razmanzainal-source.github.io/gerak/>
- Bahasa: BM (lalai) + EN, tersimpan secara setempat melalui `localStorage`
- Tiada analitik, tiada pengiklanan, tiada skrip pihak ketiga, tiada permintaan rangkaian selain fail di laman ini

## Struktur

```text
index.html                 Halaman tunggal (BM lalai, teks EN melalui atribut data-en)
css/styles.css             Gaya, tipografi, susun atur responsif, mod gerak dikurangkan
js/main.js                 Togol bahasa, menu mudah alih, lightbox, galeri, FAQ, animasi reveal
assets/fonts/              Sora + Plus Jakarta Sans (fail woff2 variable, lesen OFL disertakan)
assets/images/             Tangkapan skrin aplikasi, foto peribadi (WebP), logo, og-image.jpg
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
- Harga: GERAK Pro **RM39.90** (App Store, sekali bayar) dan **RM39.99** (Google Play, termasuk SST). Tiada langganan.
- Lesen fon: lihat `assets/fonts/OFL-*.txt` (SIL Open Font License 1.1).
