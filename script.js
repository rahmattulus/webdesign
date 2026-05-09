
    /* ============================================================
       1. NAVBAR SCROLL BEHAVIOR
       Menambahkan class 'scrolled' saat scroll melewati 80px.
       Class ini men-trigger transisi background glassmorphism via CSS.
    ============================================================ */
    const nav = document.getElementById('spklu-nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }, { passive: true });


    /* ============================================================
       2. MOBIL SCROLL ANIMATION (Hero & Road Section)
       Menggunakan window.scrollY untuk menghitung posisi mobil.
       Mobil mulai di luar kiri frame (-320px) dan bergerak ke kanan
       seiring dengan scroll halaman.
    ============================================================ */

    // --- Hero Car ---
    const heroCar = document.getElementById('hero-car');

    // --- Road Section Car ---
    const roadCar     = document.getElementById('road-car');
    const roadSection = document.getElementById('road-section');

    function updateCarPosition() {
      const scrollY = window.scrollY;
      const winW    = window.innerWidth;

      // HERO CAR:
      // Mulai bergerak dari scroll 0. Pada scroll 0, posisi = -320px (luar layar kiri).
      // Pada scroll ~600px, mobil telah melewati layar penuh.
      const heroProgress = Math.min(scrollY / 500, 1); // 0 → 1
      // Dari -320px sampai (winW + 50px) — melintas layar penuh
      const heroX = -320 + heroProgress * (winW + 420);
      heroCar.style.left = heroX + 'px';

      // ROAD SECTION CAR:
      // Gunakan posisi elemen roadSection sebagai referensi.
      if (roadSection) {
        const rect       = roadSection.getBoundingClientRect();
        const sectionTop = rect.top + scrollY; // jarak dari atas dokumen
        // Kapan mulai: saat bagian atas section masuk viewport
        const startScroll  = sectionTop - window.innerHeight;
        const endScroll    = sectionTop + rect.height;
        const rawProgress  = (scrollY - startScroll) / (endScroll - startScroll);
        const roadProgress = Math.max(0, Math.min(rawProgress, 1)); // clamp 0–1

        // Mobil mulai dari luar kiri (-280px), bergerak ke kanan melewati seluruh lebar + 280px
        const roadX = -280 + roadProgress * (winW + 560);
        roadCar.style.left = roadX + 'px';

        // Animasi roda berputar berdasarkan jarak tempuh
        // Putaran = jarak / keliling roda (r≈20px → 2π×20 ≈ 125.6px)
        const wheelAngle = (roadX / 125.6) * (180 / Math.PI);
        const wheels = roadCar.querySelectorAll('circle[r="20"]');
        wheels.forEach(w => {
          // rotate pada center masing-masing roda
          const cx = parseFloat(w.getAttribute('cx'));
          const cy = parseFloat(w.getAttribute('cy'));
          w.setAttribute('transform', `rotate(${wheelAngle}, ${cx}, ${cy})`);
        });
      }
    }

    window.addEventListener('scroll', updateCarPosition, { passive: true });
    updateCarPosition(); // panggil sekali saat load


    /* ============================================================
       3. INTERSECTION OBSERVER — Animasi Elemen Masuk Viewport
       Setiap elemen dengan class 'io-fade-up', 'io-fade-left', dsb.
       akan mendapat class 'io-visible' saat terlihat di layar.
    ============================================================ */
    const ioTargets = document.querySelectorAll('.io-fade-up, .io-fade-left, .io-fade-right');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('io-visible');
          // Hentikan observasi setelah animasi diputar sekali
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,   // mulai saat 15% elemen terlihat
      rootMargin: '0px 0px -40px 0px'
    });

    ioTargets.forEach(el => observer.observe(el));


    /* ============================================================
       4. COUNTER ANIMATION (Stats Bar)
       Menganimasi angka dari 0 ke target saat pertama kali terlihat.
    ============================================================ */
    function animateCounter(el, target, duration = 1600) {
      const start = performance.now();
      const update = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Easing ease-out quart
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * target).toLocaleString('id-ID');
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target);
          animateCounter(entry.target, target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));


    /* ============================================================
       5. SPKLU CALCULATOR (Real-time)
       Formula: Jarak = (kWh × persen/100) × efisiensi (km/kWh)
       Gauge diperbarui sesuai persentase dari jarak maksimum (800 km).
    ============================================================ */
    const dayaInput  = document.getElementById('daya-input');
    const persenInput = document.getElementById('persen-input');
    const tipeSelect = document.getElementById('tipe-select');
    const calcResult = document.getElementById('calc-result');
    const gaugeFill  = document.getElementById('gauge-fill');

    function hitungJarak() {
      const kWh        = parseFloat(dayaInput.value)  || 0;
      const persen     = parseFloat(persenInput.value) || 0;
      const efisiensi  = parseFloat(tipeSelect.value);

      // Validasi range
      const safePersen = Math.min(Math.max(persen, 0), 100);
      const safeKWh    = Math.max(kWh, 0);

      // Hitung jarak
      const jarak = (safeKWh * safePersen / 100) * efisiensi;

      // Update tampilan dengan animasi
      calcResult.style.transform = 'scale(0.95)';
      calcResult.style.opacity   = '0.6';
      setTimeout(() => {
        calcResult.textContent = Math.round(jarak).toLocaleString('id-ID');
        calcResult.style.transform = 'scale(1)';
        calcResult.style.opacity   = '1';
      }, 120);

      // Update gauge (maks referensi = 800 km)
      const gauga = Math.min((jarak / 800) * 100, 100);
      gaugeFill.style.width = gauga + '%';
    }

    // Event listeners real-time
    [dayaInput, persenInput, tipeSelect].forEach(el => {
      el.addEventListener('input', hitungJarak);
    });

    hitungJarak(); // jalankan saat load
