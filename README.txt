WEBSITE UNDANGAN TASIA & ARLEN
================================

STRUKTUR
- index.html : isi dan struktur website
- style.css  : desain responsif navy, dusty blue, putih, dan gold dengan animasi reveal
- script.js  : countdown, musik, RSVP, buku tamu
- Code.gs    : backend Google Apps Script
- assets/    : tempat menyimpan foto dan musik

A. MENYIAPKAN GOOGLE SHEETS
1. Buat Google Sheets baru.
2. Salin ID dari URL: https://docs.google.com/spreadsheets/d/ID_INI/edit
3. Buka Extensions > Apps Script.
4. Ganti isi Code.gs dengan isi file Code.gs dari paket ini.
5. Pastikan SPREADSHEET_ID berisi ID Google Sheets yang digunakan.
6. Simpan.

B. DEPLOY GOOGLE APPS SCRIPT
1. Klik Deploy > New deployment.
2. Pilih jenis Web app.
3. Execute as: Me.
4. Who has access: Anyone (agar tamu dapat mengirim RSVP).
5. Klik Deploy dan selesaikan izin akses.
6. Salin URL Web App yang berakhiran /exec.
7. Pastikan URL tersebut sama dengan konstanta SCRIPT_URL di script.js.
8. Jika mengubah Code.gs sesudah deployment, pilih Deploy > Manage deployments, edit deployment, lalu terbitkan versi baru.

C. MENAMBAHKAN FOTO DAN MUSIK
- Foto pasangan, karikatur, foto mempelai, dan background penutup tersedia di folder assets.
- couple-cover-bw.jpg dan couple-cover-color.jpg digunakan untuk transisi opening hitam-putih ke warna.
- Simpan file musik yang Anda miliki atau berhak gunakan sebagai assets/music.mp3.
- Audio mencoba berputar otomatis saat link dibuka. Jika browser memblokir autoplay bersuara, musik mulai saat tamu menekan tombol "Buka Undangan". Tombol musik dapat digunakan untuk jeda atau memutar kembali.

D. DATA YANG MASIH HARUS DILENGKAPI
- RSVP memerlukan deployment Apps Script yang dapat diakses tamu; pastikan versi ter-deploy memakai Code.gs terbaru.

E. MENJALANKAN WEBSITE
Buka index.html untuk pratinjau lokal. Untuk penggunaan publik, unggah folder website ke Netlify atau GitHub Pages.
Jangan unggah file rahasia atau data pribadi yang tidak diperlukan.


SUSUNAN HALAMAN
1. Opening: The Wedding of Tasia & Arlen, 19.03.2027, foto hitam-putih bertransisi ke warna.
2. WITH LOVE: karikatur pasangan dan terjemahan QS. Ar-Rum ayat 21.
3. BRIDE & GROOM: kutipan pembuka, profil, foto, dan Instagram.
4. WEDDING EVENT: countdown menuju akad, akad, resepsi 1, dan resepsi 2.
5. LOVE STORY: awal pertemuan, perjalanan bersama, dan komitmen.
6. WEDDING GIFT: rekening dan alamat pengiriman hadiah.
7. WISHES & PRAYERS serta penutup: RSVP, buku tamu/komentar, ucapan terima kasih dan foto background.
