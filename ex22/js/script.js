(function () {
    'use strict';

    const nutCongGat = document.getElementById('cong-gat');
    const elTrangThai = document.getElementById('trang-thai');
    const KHOA_LUU_TRU = 'ex22-che-do-giao-dien';

    if (!nutCongGat || !elTrangThai) {
        return;
    }

    function capNhatGiaoDien(laCheDoToi) {
        document.body.classList.toggle('toi', laCheDoToi);
        nutCongGat.setAttribute('aria-checked', laCheDoToi ? 'true' : 'false');
        elTrangThai.textContent = laCheDoToi
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    }

    function docTrangThaiDaLuu() {
        try {
            return localStorage.getItem(KHOA_LUU_TRU) === 'toi';
        } catch (err) {
            return false;
        }
    }

    function luuTrangThai(laCheDoToi) {
        try {
            localStorage.setItem(KHOA_LUU_TRU, laCheDoToi ? 'toi' : 'sang');
        } catch (err) {
            // Bỏ qua nếu trình duyệt chặn localStorage
        }
    }

    nutCongGat.addEventListener('click', function () {
        const cheDoMoi = !document.body.classList.contains('toi');
        capNhatGiaoDien(cheDoMoi);
        luuTrangThai(cheDoMoi);
    });

    capNhatGiaoDien(docTrangThaiDaLuu());
})();
