# 💻 My Website (Mini Project)

Proyek ini adalah *mini project* pengembangan *front-end* yang menampilkan profil dasar perusahaan dan menyertakan formulir pesan interaktif. Fokus utama proyek ini adalah pada pemrosesan data formulir (*form handling*) menggunakan JavaScript murni.

---

## ✨ Fitur dan Fungsionalitas

Proyek ini memiliki fungsionalitas utama yang ditangani sepenuhnya oleh JavaScript:

1.  **Welcoming Speech Statis:** Pesan selamat datang di bagian atas halaman diatur secara statis ke "Hi ADC, Welcome To Website".
2.  **Formulir Pesan Interaktif:** Formulir **"Message Us"** berfungsi untuk mengumpulkan data pengunjung (Nama, Tanggal Lahir, Jenis Kelamin, Pesan).
3.  **Validasi HTML5 (`required`):** Semua *field* wajib diisi (Nama, Tanggal Lahir, Pesan) divalidasi menggunakan atribut `required` HTML5.
4.  **Pemrosesan Data Real-time:** Setelah *submit* berhasil, JavaScript mengambil nilai dari semua *field*, memformat tanggal lahir, dan menampilkannya secara instan di kotak *output* di sebelah kanan.
5.  **Update Waktu Otomatis:** Kotak *output* diperbarui dengan *timestamp* sistem saat ini (Current Time) setiap kali tombol *submit* ditekan.
6.  **Form Reset:** Formulir di-*reset* ke kondisi awal setelah data berhasil dikirim dan ditampilkan.

---

## 🛠️ Struktur Proyek

### File Kunci

* `index.html`: Berisi struktur utama, elemen HTML5 semantik, dan kerangka formulir.
* `css/style.css`: Menangani seluruh tampilan visual, tata letak, dan responsivitas.
* `js/script.js`: Mengandung seluruh logika aplikasi, termasuk fungsi utama `submit` untuk pengambilan, pemformatan, dan penampilan data form.

---

## 🚀 Cara Menjalankan

Untuk melihat dan menguji proyek ini di *browser* Anda:

1.  **Clone Repositori:**
    ```bash
    git clone https://github.com/arifinddc/CodingCamp-1Dec25-ADC
    ```
2.  **Buka File:** Navigasi ke folder proyek dan buka file `index.html` langsung di *browser* modern manapun.
3.  **Pengujian Formulir:** Isi data di formulir "Message Us", lalu klik **Submit**. Data akan muncul di kotak output dan waktu saat ini diperbarui.

---

## 👨‍💻 Teknologi yang Digunakan

* **HTML5**
* **CSS3**
* **Vanilla JavaScript** (Logika Form Handling)
