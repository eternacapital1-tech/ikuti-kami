// ===== script.js =====
document.addEventListener('DOMContentLoaded', function() {
    // ---------- LOADING SCREEN ----------
    const loader = document.getElementById('loader');
    const body = document.body;

    // Sembunyikan loading setelah semua konten siap (atau maks 2 detik)
    function hideLoader() {
        loader.classList.add('hidden');
        // tambahkan class 'loaded' ke body untuk memulai animasi tombol
        body.classList.add('loaded');
        // opsional: hapus loader dari DOM setelah transisi
        setTimeout(() => {
            if (loader.parentNode) loader.style.display = 'none';
        }, 1000);
    }

    // Jika semua aset sudah dimuat, atau fallback timeout
    window.addEventListener('load', hideLoader);
    setTimeout(hideLoader, 2000); // fallback

    // ---------- RIPPLE EFFECT (saat tombol ditekan) ----------
    const buttons = document.querySelectorAll('.btn');

    function createRipple(event, btn) {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 0.8;
        const x = (event.clientX - rect.left - size / 2) || (event.touches?.[0]?.clientX - rect.left - size / 2) || size/2;
        const y = (event.clientY - rect.top - size / 2) || (event.touches?.[0]?.clientY - rect.top - size / 2) || size/2;

        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.background = 'rgba(255,255,255,0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'rippleAnim 0.5s ease-out';
        ripple.style.pointerEvents = 'none';

        btn.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    buttons.forEach(btn => {
        // event untuk mouse & touch
        btn.addEventListener('click', function(e) {
            // Jika tombol memiliki data-status (maintenance/comingsoon), tampilkan alert dan cegah link
            const status = btn.getAttribute('data-status');
            if (status === 'maintenance') {
                e.preventDefault();
                alert('🔧 Halaman ini sedang dalam maintenance.');
            } else if (status === 'comingsoon') {
                e.preventDefault();
                alert('✨ Fitur akan segera hadir! Nantikan ya.');
            }
            // ripple tetap dibuat meskipun dicegah
            createRipple(e, btn);
        });

        btn.addEventListener('touchstart', function(e) {
            createRipple(e, btn);
        }, { passive: true });
    });

    // ---------- SMOOTH EXTRA: microinteraction saat tombol disentuh (mobile) ----------
    // sudah di-handle oleh CSS active dan ripple
});