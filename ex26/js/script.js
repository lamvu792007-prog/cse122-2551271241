(function () {
    'use strict';

    const frmClb = document.getElementById('frmClb');
    const inputHoTen = document.getElementById('hoTen');
    const inputMaSv = document.getElementById('maSv');
    const selectLop = document.getElementById('lop');
    const elKetQua = document.getElementById('ketQua');

    if (!frmClb || !inputHoTen || !inputMaSv || !selectLop || !elKetQua) {
        return;
    }

    function kiemTraKhoangTrang(oNhap, thongDiep) {
        if (oNhap.value.trim() === '') {
            oNhap.setCustomValidity(thongDiep);
        } else {
            oNhap.setCustomValidity('');
        }
    }

    inputHoTen.addEventListener('input', function () {
        inputHoTen.setCustomValidity('');
    });

    inputMaSv.addEventListener('input', function () {
        inputMaSv.setCustomValidity('');
    });

    frmClb.addEventListener('submit', function (e) {
        e.preventDefault();

        kiemTraKhoangTrang(inputHoTen, 'Vui lòng nhập họ và tên.');
        kiemTraKhoangTrang(inputMaSv, 'Vui lòng nhập mã sinh viên.');

        if (!frmClb.checkValidity()) {
            frmClb.reportValidity();
            elKetQua.classList.add('d-none');
            return;
        }

        const hoTen = inputHoTen.value.trim();
        const maSv = inputMaSv.value.trim();
        const lop = selectLop.value;
        const radioChon = frmClb.querySelector('input[name="kn"]:checked');
        const kyNang = radioChon ? radioChon.value : 'HTML5 / CSS3';

        elKetQua.textContent =
            'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
        elKetQua.classList.remove('d-none');
    });

    frmClb.addEventListener('reset', function () {
        inputHoTen.setCustomValidity('');
        inputMaSv.setCustomValidity('');
        elKetQua.textContent = '';
        elKetQua.classList.add('d-none');
    });
})();
