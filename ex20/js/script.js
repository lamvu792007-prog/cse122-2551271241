(function () {
    'use strict';

    const elAnh = document.getElementById('anh-mau');
    const elThanhNut = document.getElementById('thanh-nut');

    if (!elAnh || !elThanhNut) {
        return;
    }

    const danhSachNut = elThanhNut.querySelectorAll('.nut');

    function apDungHieuUng(nutDuocChon) {
        const lopHieuUng = nutDuocChon.dataset.fx;
        if (!lopHieuUng) {
            return;
        }

        elAnh.className = 'anh-mau ' + lopHieuUng;

        danhSachNut.forEach(function (nut) {
            const laNutNay = nut === nutDuocChon;
            nut.classList.toggle('dang-chon', laNutNay);
            nut.setAttribute('aria-pressed', laNutNay ? 'true' : 'false');
        });
    }

    elThanhNut.addEventListener('click', function (event) {
        const nut = event.target.closest('.nut');
        if (!nut) {
            return;
        }
        apDungHieuUng(nut);
    });
})();
