# Sumber gambar

Semua identitas dan berita bersifat fiktif. Foto berita hanya ilustrasi, bukan bukti kegiatan nyata. File gambar tidak disimpan di backend; frontend memakai URL HTTPS langsung. Ketersediaan URL bergantung pada penyedia.

## Siswa dan guru

Setiap profil menggunakan [DiceBear Avataaars](https://www.dicebear.com/styles/avataaars/) dengan seed unik `sekolahlab-student-ID` atau `sekolahlab-teacher-ID`. Ini ilustrasi avatar, bukan foto orang asli. Akun yang terkait profil memakai avatar yang sama.

## Kontak chat

Avatar kontak juga memakai [DiceBear Avataaars](https://www.dicebear.com/styles/avataaars/) dengan seed unik `sekolahlab-contact-ID`. Kontak bukan orang asli.

## Berita

Foto berasal dari halaman Unsplash dengan [lisensi Unsplash](https://unsplash.com/license). Empat gambar dipakai ulang untuk 10 berita.

| ID berita | Foto / fotografer |
| --- | --- |
| 1, 7 | [Buku terbuka — Taylor Burnfield](https://unsplash.com/photos/books-are-open-on-a-wooden-table-79IBSeVqN88) |
| 3, 4, 9 | [Tumpukan buku — Eman Ali](https://unsplash.com/photos/a-stack-of-books-FDuxrHs9zpE) |
| 6, 10 | [Lapangan basket — travis jones](https://unsplash.com/photos/empty-basketball-court-YO1A16JteXg) |
| 2, 5, 8 | [Komputer — Fernando Hernandez](https://unsplash.com/photos/flat-screen-monitor-turned-on-CosHjyONRk8) |

URL CDN lengkap disimpan pada `src/data/news.json`. Tidak ada upload gambar atau ketergantungan jaringan pada pengambilan data JSON. Gunakan gambar fallback di frontend jika layanan gambar tidak bisa diakses.

## Menu kafe

Setiap menu memakai satu foto Unsplash ([lisensi Unsplash](https://unsplash.com/license)) dengan potongan persegi 800×800. Foto hanya ilustrasi, bukan produk asli.

| ID menu | Menu | Foto / fotografer |
| --- | --- | --- |
| 1 | Espresso | [Espresso dari portafilter — Mohamed Shaffaf](https://unsplash.com/photos/espresso-dripping-from-metal-portafilter-RZJRWMnd0DM) |
| 2 | Cappuccino | [Latte art cappuccino — Panchanok Juntanarach](https://unsplash.com/photos/a-close-up-of-latte-art-on-a-cappuccino-GT5klubwZhI) |
| 3 | Caffe Latte | [Latte art hati — Nathan Dumlao](https://unsplash.com/photos/top-view-photography-of-heart-latte-coffee-XOhI_kW_TaM) |
| 4 | Americano | [Americano di meja marmer — engin akyurt](https://unsplash.com/photos/hot-americano-coffees-on-marble-table-exlwbbWjE18) |
| 5 | Iced Vanilla Latte | [Iced latte dalam gelas — Demi DeHerrera](https://unsplash.com/photos/glass-cup-filled-with-ice-latte-on-tabletop-L-sm1B4L1Ns) |
| 6 | Matcha Latte | [Matcha latte — Liana S](https://unsplash.com/photos/a-cup-of-matcha-latte-with-latte-art-U4kneR_s7bU) |
| 7 | Hot Chocolate | [Cokelat panas — Karthick Gislen](https://unsplash.com/photos/a-cup-of-hot-chocolate-on-a-saucer-yDW7zDoDRQo) |
| 8 | Lime Iced Tea | [Es teh — Mae Mu](https://unsplash.com/photos/clear-drinking-glass-with-tea-kbch-i63YTg) |
| 9 | Strawberry Smoothie | [Smoothie stroberi — Shoeib Abolhassani](https://unsplash.com/photos/a-refreshing-strawberry-smoothie-with-mint-garnish-Z89c2emrRn4) |
| 10 | Lemonade | [Minuman lemon — Laura Chouette](https://unsplash.com/photos/clear-drinking-glass-with-lemon-juice-TecD-1MTMiE) |

URL CDN lengkap disimpan pada `src/data/menus.json`.

## Cake & bakery

Setiap item memakai satu foto Unsplash ([lisensi Unsplash](https://unsplash.com/license)) dengan potongan persegi 800×800. Foto hanya ilustrasi, bukan produk asli.

| ID | Item | Foto / fotografer |
| --- | --- | --- |
| 1 | Blueberry Cheesecake | [Cheesecake blueberry — A Studios](https://unsplash.com/photos/a-slice-of-cheesecake-with-blueberries-on-a-plate-lKF0Urvp4RY) |
| 2 | Chocolate Fudge Cake | [Potongan kue cokelat — Will Echols](https://unsplash.com/photos/sliced-chocolate-cake-beside-fork-on-plate-P_l1bJQpQF0) |
| 3 | Red Velvet Cake | [Red velvet — Bruce Tang](https://unsplash.com/photos/sliced-red-velvet-cake-fxodEwTvn_0) |
| 4 | Tiramisu | [Tiramisu dalam gelas — mediha ekici](https://unsplash.com/photos/a-delicious-tiramisu-dessert-in-a-glass-dish-v5m_Dm7BQ_c) |
| 5 | Carrot Cake | [Carrot cake dengan pecan — Haberdoedas](https://unsplash.com/photos/carrot-cake-slice-with-pecans-Jk9P3FPskFY) |
| 6 | Butter Croissant | [Croissant — Vicky Nguyen](https://unsplash.com/photos/a-croissant-sitting-on-top-of-a-cork-coaster-a4xoMVKzbak) |
| 7 | Cinnamon Roll | [Cinnamon roll dengan ceri — César O'neill](https://unsplash.com/photos/glazed-cinnamon-roll-topped-with-a-bright-red-cherry-9qyxmIlg9Xo) |
| 8 | Blueberry Muffin | [Muffin blueberry — L S](https://unsplash.com/photos/two-blueberry-muffins-with-fresh-blueberries-on-a-plate-pAMMW_nqABU) |
| 9 | Strawberry Sprinkle Donut | [Donat pink dengan sprinkle — Glen Carrie](https://unsplash.com/photos/a-pink-donut-with-colorful-sprinkles-on-a-light-background-28aeORWhoxU) |
| 10 | Banana Bread | [Banana bread — Wouter Supardi Salari](https://unsplash.com/photos/a-loaf-of-banana-bread-sitting-on-top-of-a-white-plate-uFlXozTlD1U) |

URL CDN lengkap disimpan pada `src/data/bakeries.json`.

## Komik

Semua judul, penulis, dan sinopsis komik bersifat fiktif. Sampul memakai foto Unsplash ([lisensi Unsplash](https://unsplash.com/license)) dengan potongan potret 600×800. Foto ini hanya ilustrasi, bukan sampul komik asli, dan tidak memuat karakter atau logo komik berhak cipta.

| ID | Komik | Foto / sumber |
| --- | --- | --- |
| 1 | Gerbang Danau Merah | [Torii di Danau Ashi — Tianshu Liu](https://unsplash.com/photos/red-torii-gate-in-hakone-lake-SBK40fdKbAg) |
| 2 | Naga Kembar Kuil Senja | [Lukisan naga di dinding — Andrea Sun](https://unsplash.com/photos/a-black-and-white-picture-of-a-dragon-on-a-wall-UtrR7X8iCFc) |
| 3 | Langit di Atas Fuji | [Gunung Fuji dari Chureito — Manuel Cosentino](https://unsplash.com/photos/chureito-pagoda-and-mount-fuji-n--CMLApjfI) |
| 4 | Pagoda Bulan Purnama | [Pagoda dan bulan purnama, Tsuchiya Kōitsu — The Cleveland Museum of Art](https://unsplash.com/photos/a-painting-of-a-pagoda-with-a-full-moon-in-the-background-08nPaN8uEdg) |
| 5 | Musafir Jalan Lama | [Mount Kanō, Andō Hiroshige — Library of Congress](https://unsplash.com/photos/mount-kano-in-kazusa-province-ULl31hxiehE) |
| 6 | Detektif Lorong Hitam | [Sketsa tinta kota — Fons Heijnsbroek](https://unsplash.com/photos/ink-sketch-of-figures-and-buildings-in-dark-tones-zpJxXxFjnLU) |
| 7 | Penjaga Samudra | [Gambar ikan di dinding bata — mdreza jalali](https://unsplash.com/photos/drawing-of-a-fish-on-a-brick-wall-Y9NhwhBAkUM) |
| 8 | Penjelajah Tiga Puncak | [Sketsa gunung — Nicolás Pinilla](https://unsplash.com/photos/black-and-white-boat-sketch-aaWd4Nl9oFA) |
| 9 | Buku Sketsa Raka | [Buku sketsa dan pena — Maryna Kazmirova](https://unsplash.com/photos/pen-beside-notebook-U3_zGUS0CmM) |
| 10 | Ratu Bulan Spiral | [Gambar tinta bulan — Usynor](https://unsplash.com/photos/moon-with-human-face-ink-drawing-pYTm4wqAUwA) |

URL CDN lengkap disimpan pada `src/data/comics.json`.
