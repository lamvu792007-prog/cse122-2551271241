(function () {
    'use strict';

    const formLich = document.getElementById('form-lich');
    const inputNgay = document.getElementById('ngay');
    const inputThang = document.getElementById('thang');
    const inputNam = document.getElementById('nam');

    const elNam = document.getElementById('hien-thi-nam');
    const elThang = document.getElementById('hien-thi-thang');
    const elNgay = document.getElementById('hien-thi-ngay');
    const elThu = document.getElementById('hien-thi-thu');
    const elLoiChao = document.getElementById('loi-chao');
    const elThongBaoLoi = document.getElementById('thong-bao-loi');

    const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

    function layLoiChaoTheoGio(gio) {
        if (gio < 12) {
            return 'Chào buổi sáng!';
        }
        if (gio < 18) {
            return 'Chào buổi chiều!';
        }
        return 'Chào buổi tối!';
    }

    function capNhatLoiChao() {
        const gioHienTai = new Date().getHours();
        elLoiChao.textContent = layLoiChaoTheoGio(gioHienTai);
    }

    function taoNgayHopLe(nam, thang, ngay) {
        if (!Number.isInteger(nam) || !Number.isInteger(thang) || !Number.isInteger(ngay)) {
            return null;
        }
        if (nam < 1 || nam > 9999 || thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
            return null;
        }

        const doiTuongNgay = new Date(nam, thang - 1, ngay);
        // Tránh cơ chế tự cộng 1900 của JavaScript với năm từ 0 đến 99
        doiTuongNgay.setFullYear(nam, thang - 1, ngay);

        // Kiểm tra chống tràn ngày (ví dụ 30/02 -> 02/03 hoặc 31/04 -> 01/05)
        if (
            doiTuongNgay.getFullYear() !== nam ||
            doiTuongNgay.getMonth() !== thang - 1 ||
            doiTuongNgay.getDate() !== ngay
        ) {
            return null;
        }

        return doiTuongNgay;
    }

    function xoaTrangThaiLoi() {
        elThongBaoLoi.textContent = '';
        inputNgay.classList.remove('loi-nhap');
        inputThang.classList.remove('loi-nhap');
        inputNam.classList.remove('loi-nhap');
    }

    function hienThiLoi(thongDiep, danhSachO) {
        xoaTrangThaiLoi();
        elThongBaoLoi.textContent = thongDiep;
        if (Array.isArray(danhSachO)) {
            danhSachO.forEach(function (oNhap) {
                oNhap.classList.add('loi-nhap');
            });
        }
    }

    function vietHoaChuCaiDau(chuoi) {
        if (!chuoi) {
            return '';
        }
        return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
    }

    function hienThiToLich(doiTuongNgay) {
        const nam = doiTuongNgay.getFullYear();
        const thang = doiTuongNgay.getMonth() + 1;
        const ngay = doiTuongNgay.getDate();
        const thuTrongTuan = vietHoaChuCaiDau(dinhDangThu.format(doiTuongNgay));

        elNam.textContent = String(nam);
        elThang.textContent = 'Tháng ' + thang;
        elNgay.textContent = String(ngay);
        elThu.textContent = thuTrongTuan;
    }

    function khoiTaoMacDinh() {
        const homNay = new Date();
        const ngay = homNay.getDate();
        const thang = homNay.getMonth() + 1;
        const nam = homNay.getFullYear();

        inputNgay.value = String(ngay);
        inputThang.value = String(thang);
        inputNam.value = String(nam);

        hienThiToLich(homNay);
        capNhatLoiChao();
    }

    function docSoNguyen(oNhap) {
        const chuoi = oNhap.value.trim();
        if (chuoi === '' || !/^-?\d+$/.test(chuoi)) {
            return NaN;
        }
        return Number(chuoi);
    }

    formLich.addEventListener('submit', function (event) {
        event.preventDefault();
        capNhatLoiChao();

        const ngay = docSoNguyen(inputNgay);
        const thang = docSoNguyen(inputThang);
        const nam = docSoNguyen(inputNam);

        if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
            const oLoi = [];
            if (Number.isNaN(ngay)) oLoi.push(inputNgay);
            if (Number.isNaN(thang)) oLoi.push(inputThang);
            if (Number.isNaN(nam)) oLoi.push(inputNam);
            hienThiLoi('Vui lòng nhập đầy đủ số nguyên hợp lệ cho Ngày, Tháng, Năm.', oLoi);
            return;
        }

        if (nam < 1 || nam > 9999) {
            hienThiLoi('Năm phải nằm trong khoảng từ 1 đến 9999.', [inputNam]);
            return;
        }

        if (thang < 1 || thang > 12) {
            hienThiLoi('Tháng phải nằm trong khoảng từ 1 đến 12.', [inputThang]);
            return;
        }

        if (ngay < 1 || ngay > 31) {
            hienThiLoi('Ngày phải nằm trong khoảng từ 1 đến 31.', [inputNgay]);
            return;
        }

        const doiTuongNgay = taoNgayHopLe(nam, thang, ngay);
        if (!doiTuongNgay) {
            hienThiLoi(
                'Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại trong lịch. Vui lòng kiểm tra lại.',
                [inputNgay, inputThang, inputNam]
            );
            return;
        }

        xoaTrangThaiLoi();
        hienThiToLich(doiTuongNgay);
    });

    [inputNgay, inputThang, inputNam].forEach(function (oNhap) {
        oNhap.addEventListener('input', function () {
            oNhap.classList.remove('loi-nhap');
            if (elThongBaoLoi.textContent) {
                elThongBaoLoi.textContent = '';
            }
        });
    });

    khoiTaoMacDinh();
})();
