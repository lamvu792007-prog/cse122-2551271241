(function () {
    'use strict';

    const formDk = document.getElementById('form-dk');
    const inputHoTen = document.getElementById('ho-ten');
    const inputEmail = document.getElementById('email');
    const inputMatKhau = document.getElementById('mat-khau');
    const inputXacNhan = document.getElementById('xac-nhan');

    const tbHoTen = document.getElementById('tb-ho-ten');
    const tbEmail = document.getElementById('tb-email');
    const tbMatKhau = document.getElementById('tb-mat-khau');
    const tbXacNhan = document.getElementById('tb-xac-nhan');
    const elKetQua = document.getElementById('ket-qua-dk');

    const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function datTrangThai(oNhap, elThongBao, hopLe, thongDiep) {
        oNhap.classList.remove('loi', 'ok');
        elThongBao.classList.remove('loi', 'ok');

        if (hopLe) {
            oNhap.classList.add('ok');
            oNhap.setAttribute('aria-invalid', 'false');
            elThongBao.classList.add('ok');
            elThongBao.textContent = '✓ Hợp lệ';
        } else {
            oNhap.classList.add('loi');
            oNhap.setAttribute('aria-invalid', 'true');
            elThongBao.classList.add('loi');
            elThongBao.textContent = '✗ ' + thongDiep;
        }

        return hopLe;
    }

    function kiemTraHoTen() {
        const giaTri = inputHoTen.value.trim();
        if (giaTri === '') {
            return datTrangThai(inputHoTen, tbHoTen, false, 'Họ và tên không được để trống');
        }
        if (giaTri.length < 2) {
            return datTrangThai(inputHoTen, tbHoTen, false, 'Họ và tên phải có ít nhất 2 ký tự');
        }
        return datTrangThai(inputHoTen, tbHoTen, true);
    }

    function kiemTraEmail() {
        const giaTri = inputEmail.value.trim();
        if (giaTri === '') {
            return datTrangThai(inputEmail, tbEmail, false, 'Email không được để trống');
        }
        const viTriAt = giaTri.indexOf('@');
        if (viTriAt === -1) {
            return datTrangThai(inputEmail, tbEmail, false, 'Email không hợp lệ (thiếu ký tự @)');
        }
        const phanMien = giaTri.slice(viTriAt + 1);
        if (phanMien === '' || phanMien.indexOf('.') === -1) {
            return datTrangThai(inputEmail, tbEmail, false, 'Email không hợp lệ (thiếu tên miền)');
        }
        if (!REGEX_EMAIL.test(giaTri)) {
            return datTrangThai(
                inputEmail,
                tbEmail,
                false,
                'Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)'
            );
        }
        return datTrangThai(inputEmail, tbEmail, true);
    }

    function kiemTraMatKhau() {
        const giaTri = inputMatKhau.value;
        if (giaTri === '') {
            return datTrangThai(inputMatKhau, tbMatKhau, false, 'Mật khẩu không được để trống');
        }
        if (giaTri.length < 6) {
            return datTrangThai(inputMatKhau, tbMatKhau, false, 'Mật khẩu phải có ít nhất 6 ký tự');
        }
        return datTrangThai(inputMatKhau, tbMatKhau, true);
    }

    function kiemTraXacNhan() {
        const matKhau = inputMatKhau.value;
        const xacNhan = inputXacNhan.value;
        if (xacNhan === '') {
            return datTrangThai(inputXacNhan, tbXacNhan, false, 'Vui lòng xác nhận lại mật khẩu');
        }
        if (xacNhan !== matKhau) {
            return datTrangThai(inputXacNhan, tbXacNhan, false, 'Mật khẩu xác nhận không khớp');
        }
        if (matKhau.length < 6) {
            return datTrangThai(
                inputXacNhan,
                tbXacNhan,
                false,
                'Mật khẩu ở trên phải có ít nhất 6 ký tự'
            );
        }
        return datTrangThai(inputXacNhan, tbXacNhan, true);
    }

    function xoaThongBaoThanhCong() {
        if (elKetQua.textContent) {
            elKetQua.textContent = '';
        }
    }

    inputHoTen.addEventListener('input', function () {
        xoaThongBaoThanhCong();
        kiemTraHoTen();
    });

    inputEmail.addEventListener('input', function () {
        xoaThongBaoThanhCong();
        kiemTraEmail();
    });

    inputMatKhau.addEventListener('input', function () {
        xoaThongBaoThanhCong();
        kiemTraMatKhau();
        if (inputXacNhan.value !== '' || inputXacNhan.classList.contains('loi') || inputXacNhan.classList.contains('ok')) {
            kiemTraXacNhan();
        }
    });

    inputXacNhan.addEventListener('input', function () {
        xoaThongBaoThanhCong();
        kiemTraXacNhan();
    });

    formDk.addEventListener('submit', function (event) {
        event.preventDefault();

        const hopLeHoTen = kiemTraHoTen();
        const hopLeEmail = kiemTraEmail();
        const hopLeMatKhau = kiemTraMatKhau();
        const hopLeXacNhan = kiemTraXacNhan();

        if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
            elKetQua.textContent =
                '✓ Đăng ký tài khoản thành công cho ' + inputHoTen.value.trim() + '!';
            return;
        }

        elKetQua.textContent = '';

        if (!hopLeHoTen) {
            inputHoTen.focus();
        } else if (!hopLeEmail) {
            inputEmail.focus();
        } else if (!hopLeMatKhau) {
            inputMatKhau.focus();
        } else {
            inputXacNhan.focus();
        }
    });
})();
