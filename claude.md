# Project Context: SPKLU Infrastructure (Clean White Futurism)

## 1. Project Overview
Anda adalah AI Coding Assistant. Tugas Anda membantu membangun website *Company Profile* untuk **SPKLU** (Stasiun Pengisian Kendaraan Listrik Umum). Website ini ditujukan untuk tugas mata kuliah Web Desain. Kode harus menunjukkan kemahiran dalam manipulasi DOM native dan CSS modern tanpa bantuan framework.

## 2. Tech Stack & Constraints
- **Core:** HTML5 (Semantic), CSS3 (Pure), Vanilla JavaScript (ES6+).
- **Hard Ban:** Dilarang menggunakan Tailwind, Bootstrap, jQuery, atau library animasi eksternal.
- **Requirement:** Harus menggunakan **Native Parallax** (CSS 3D) dan **Intersection Observer API** untuk animasi in-out.

## 3. Visual Identity (Clean White Futurism)
Estetika kali ini adalah "Clean, White, High-Tech, & Professional".
- **Background Utama:** Putih bersih (`#ffffff`) atau abu-abu sangat muda (`#f8fafc`).
- **Warna Aksen:** Electric Blue (`#0066ff`) atau Cyan (`#0891b2`) untuk elemen interaktif.
- **Surface & Cards:** Putih transparan dengan efek **Glassmorphism** (`backdrop-filter: blur`) dan border sangat tipis.
- **Shadows:** Gunakan *soft shadows* yang luas dan halus untuk memberikan kedalaman (depth) tanpa terlihat kotor.
- **Tipografi:** 
    - Headings: *Rajdhani* (Bold, Uppercase, Tech-vibe).
    - Body: *Inter* atau *Geist* (Clean & Modern).
- **Layout:** Futuristik dengan penggunaan *grid* yang asimetris namun tetap seimbang, serta banyak *white space*.

## 4. Key Mechanics
1. **Parallax:** Gunakan metode CSS 3D (`perspective` & `translateZ`) pada background yang bernuansa cerah/arsitektur modern.
2. **Animasi In-Out:** Gunakan `Intersection Observer`. Elemen harus muncul dengan halus (misal: slide-up + fade-in) saat di-scroll.
3. **SPKLU Calculator:** Fitur konversi daya ke jarak tempuh KM secara real-time. UI harus terlihat seperti panel instrumen digital yang bersih.

## 5. Coding Principles
- **BEM-ish Naming:** Gunakan penamaan class CSS yang terorganisir (misal: `.spklu-hero`, `.spklu-calc__input`).
- **Performance:** Pastikan transisi menggunakan `transform` dan `opacity` untuk performa 60fps.
- **Komentar:** Sertakan komentar edukatif di setiap blok kode penting agar mahasiswa (user) dapat menjelaskan alurnya saat presentasi.
- **Responsiveness:** Wajib mobile-friendly menggunakan media queries native.

## 6. Output Expectation
- Jangan merubah struktur dasar `parallax-wrapper` kecuali diminta.
- Jika membuat komponen baru, pastikan warnanya konsisten dengan tema "Clean White" (hindari warna hitam pekat, gunakan abu-abu gelap `#1e293b` untuk teks).