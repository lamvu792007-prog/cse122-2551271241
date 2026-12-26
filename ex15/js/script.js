(function () {
    'use strict';

    const elPhepTinh = document.getElementById('phep-tinh');
    const elKetQua = document.getElementById('ket-qua');
    const elLuoiPhim = document.getElementById('luoi-phim');

    let bieuThuc = '';
    let vuaTinhXong = false;
    let dangLoi = false;

    const TOAN_TU_NHI_NGOI = ['+', '−', '×', '÷'];

    function laToanTuNhiNgoi(kyTu) {
        return TOAN_TU_NHI_NGOI.indexOf(kyTu) !== -1;
    }

    function dinhDangHienThiBieuThuc(chuoi) {
        return chuoi.replace(/([+−×÷])/g, ' $1 ').replace(/\s+/g, ' ').trim();
    }

    function dinhDangSoKetQua(giaTri) {
        if (!Number.isFinite(giaTri)) {
            return null;
        }
        const lamTron = Number(giaTri.toPrecision(12));
        if (Object.is(lamTron, -0)) {
            return '0';
        }
        return String(lamTron);
    }

    function capNhatManHinh(hienThiKetQua) {
        elPhepTinh.textContent = dinhDangHienThiBieuThuc(bieuThuc);
        if (typeof hienThiKetQua === 'string') {
            elKetQua.textContent = hienThiKetQua;
        } else {
            elKetQua.textContent = bieuThuc === '' ? '0' : dinhDangHienThiBieuThuc(bieuThuc);
        }
        elPhepTinh.scrollLeft = elPhepTinh.scrollWidth;
        elKetQua.scrollLeft = elKetQua.scrollWidth;
    }

    function xoaSach() {
        bieuThuc = '';
        vuaTinhXong = false;
        dangLoi = false;
        capNhatManHinh('0');
    }

    function tachToken(chuoi) {
        const tokens = [];
        let i = 0;

        while (i < chuoi.length) {
            const ch = chuoi[i];

            if (ch === ' ') {
                i++;
                continue;
            }

            if ((ch >= '0' && ch <= '9') || ch === '.') {
                let so = '';
                let coDauCham = false;
                while (i < chuoi.length && ((chuoi[i] >= '0' && chuoi[i] <= '9') || chuoi[i] === '.')) {
                    if (chuoi[i] === '.') {
                        if (coDauCham) {
                            throw new Error('Số thập phân không hợp lệ');
                        }
                        coDauCham = true;
                    }
                    so += chuoi[i];
                    i++;
                }
                if (so === '.') {
                    throw new Error('Dấu chấm đơn lẻ');
                }
                tokens.push({ loai: 'SO', giaTri: Number(so) });
                continue;
            }

            if (ch === '+' || ch === '−' || ch === '-' || ch === '×' || ch === '*' || ch === '÷' || ch === '/') {
                let chuan = ch;
                if (ch === '−') chuan = '-';
                if (ch === '×') chuan = '*';
                if (ch === '÷') chuan = '/';
                tokens.push({ loai: 'OP', giaTri: chuan });
                i++;
                continue;
            }

            if (ch === '%' || ch === '(' || ch === ')') {
                tokens.push({ loai: ch, giaTri: ch });
                i++;
                continue;
            }

            throw new Error('Ký tự không hợp lệ');
        }

        // Chèn phép nhân ngầm: 2(3), )(, 5%(2), )2
        const ketQua = [];
        for (let j = 0; j < tokens.length; j++) {
            const hien = tokens[j];
            if (j > 0) {
                const truoc = tokens[j - 1];
                const canNhanNgam =
                    (truoc.loai === 'SO' || truoc.loai === ')' || truoc.loai === '%') &&
                    (hien.loai === '(' || (truoc.loai !== 'SO' && hien.loai === 'SO'));
                if (canNhanNgam) {
                    ketQua.push({ loai: 'OP', giaTri: '*' });
                }
            }
            ketQua.push(hien);
        }

        return ketQua;
    }

    // Bộ phân tích biểu thức toán học an toàn (không dùng eval / Function)
    function tinhBieuThucAnToan(chuoi) {
        const tokens = tachToken(chuoi);
        if (tokens.length === 0) {
            return 0;
        }

        let viTri = 0;

        function xem() {
            return tokens[viTri];
        }

        function an() {
            return tokens[viTri++];
        }

        function phanTichCongTru() {
            let trai = phanTichNhanChia();
            while (xem() && xem().loai === 'OP' && (xem().giaTri === '+' || xem().giaTri === '-')) {
                const op = an().giaTri;
                const phai = phanTichNhanChia();
                trai = op === '+' ? trai + phai : trai - phai;
            }
            return trai;
        }

        function phanTichNhanChia() {
            let trai = phanTichMotNgoi();
            while (xem() && xem().loai === 'OP' && (xem().giaTri === '*' || xem().giaTri === '/')) {
                const op = an().giaTri;
                const phai = phanTichMotNgoi();
                if (op === '/') {
                    if (phai === 0) {
                        throw new Error('Chia cho 0');
                    }
                    trai = trai / phai;
                } else {
                    trai = trai * phai;
                }
            }
            return trai;
        }

        function phanTichMotNgoi() {
            if (xem() && xem().loai === 'OP' && (xem().giaTri === '+' || xem().giaTri === '-')) {
                const op = an().giaTri;
                const giaTri = phanTichMotNgoi();
                return op === '-' ? -giaTri : giaTri;
            }
            return phanTichPhanTram();
        }

        function phanTichPhanTram() {
            let giaTri = phanTichCoSo();
            while (xem() && xem().loai === '%') {
                an();
                giaTri = giaTri / 100;
            }
            return giaTri;
        }

        function phanTichCoSo() {
            const tk = xem();
            if (!tk) {
                throw new Error('Biểu thức thiếu toán hạng');
            }
            if (tk.loai === 'SO') {
                an();
                return tk.giaTri;
            }
            if (tk.loai === '(') {
                an();
                const giaTri = phanTichCongTru();
                if (!xem() || xem().loai !== ')') {
                    throw new Error('Thiếu dấu đóng ngoặc');
                }
                an();
                return giaTri;
            }
            throw new Error('Cú pháp biểu thức không hợp lệ');
        }

        const ketQua = phanTichCongTru();
        if (viTri < tokens.length) {
            throw new Error('Biểu thức dư ký tự');
        }
        return ketQua;
    }

    function layPhanSoCuoi() {
        const khop = bieuThuc.match(/[0-9.]+$/);
        return khop ? khop[0] : '';
    }

    function nhapSoHoacCham(kyTu) {
        if (dangLoi || vuaTinhXong) {
            bieuThuc = '';
            vuaTinhXong = false;
            dangLoi = false;
        }

        if (kyTu === '.') {
            const soCuoi = layPhanSoCuoi();
            if (soCuoi.indexOf('.') !== -1) {
                return;
            }
            if (soCuoi === '') {
                bieuThuc += '0.';
            } else {
                bieuThuc += '.';
            }
        } else {
            const soCuoi = layPhanSoCuoi();
            if (soCuoi === '0') {
                bieuThuc = bieuThuc.slice(0, -1) + kyTu;
            } else {
                bieuThuc += kyTu;
            }
        }

        capNhatManHinh();
    }

    function nhapToanTu(kyTu) {
        if (dangLoi) {
            xoaSach();
        }

        if (vuaTinhXong) {
            vuaTinhXong = false;
        }

        if (kyTu === '%') {
            const cuoi = bieuThuc.slice(-1);
            if (bieuThuc === '' || laToanTuNhiNgoi(cuoi) || cuoi === '(') {
                return;
            }
            bieuThuc += '%';
            capNhatManHinh();
            return;
        }

        if (bieuThuc === '') {
            if (kyTu === '−') {
                bieuThuc = '−';
                capNhatManHinh();
            }
            return;
        }

        const cuoi = bieuThuc.slice(-1);
        if (cuoi === '(') {
            if (kyTu === '−') {
                bieuThuc += '−';
                capNhatManHinh();
            }
            return;
        }

        if (laToanTuNhiNgoi(cuoi)) {
            if (bieuThuc.length === 1 && cuoi === '−') {
                return;
            }
            bieuThuc = bieuThuc.slice(0, -1) + kyTu;
        } else {
            bieuThuc += kyTu;
        }

        capNhatManHinh();
    }

    function nhapNgoacThongMinh() {
        if (dangLoi || vuaTinhXong) {
            bieuThuc = '';
            vuaTinhXong = false;
            dangLoi = false;
        }

        let soMo = 0;
        let soDong = 0;
        for (let i = 0; i < bieuThuc.length; i++) {
            if (bieuThuc[i] === '(') soMo++;
            if (bieuThuc[i] === ')') soDong++;
        }

        const cuoi = bieuThuc.slice(-1);
        const ketThucBangGiaTri = /[0-9)%]/.test(cuoi);

        if (soMo > soDong && ketThucBangGiaTri) {
            bieuThuc += ')';
        } else {
            bieuThuc += '(';
        }

        capNhatManHinh();
    }

    function tinhKetQua() {
        if (bieuThuc === '' || dangLoi) {
            return;
        }

        const bieuThucHienTai = bieuThuc;
        try {
            const giaTri = tinhBieuThucAnToan(bieuThucHienTai);
            const chuoiKetQua = dinhDangSoKetQua(giaTri);

            if (chuoiKetQua === null) {
                throw new Error('Không hợp lệ');
            }

            elPhepTinh.textContent = dinhDangHienThiBieuThuc(bieuThucHienTai);
            elKetQua.textContent = chuoiKetQua;
            bieuThuc = chuoiKetQua.replace(/^-/, '−');
            vuaTinhXong = true;
            dangLoi = false;
        } catch (err) {
            elPhepTinh.textContent = dinhDangHienThiBieuThuc(bieuThucHienTai);
            elKetQua.textContent = 'Lỗi';
            bieuThuc = '';
            vuaTinhXong = false;
            dangLoi = true;
        }
    }

    function xoaMotKyTu() {
        if (dangLoi) {
            xoaSach();
            return;
        }
        if (vuaTinhXong) {
            vuaTinhXong = false;
        }
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }

    elLuoiPhim.addEventListener('click', function (event) {
        const nut = event.target.closest('button');
        if (!nut) {
            return;
        }

        const hanhDong = nut.dataset.hanhDong;
        const giaTri = nut.dataset.giaTri;

        if (hanhDong === 'xoa') {
            xoaSach();
            return;
        }
        if (hanhDong === 'ngoac') {
            nhapNgoacThongMinh();
            return;
        }
        if (hanhDong === 'bang') {
            tinhKetQua();
            return;
        }
        if (giaTri) {
            if ((giaTri >= '0' && giaTri <= '9') || giaTri === '.') {
                nhapSoHoacCham(giaTri);
            } else {
                nhapToanTu(giaTri);
            }
        }
    });

    document.addEventListener('keydown', function (event) {
        const key = event.key;

        if ((key >= '0' && key <= '9') || key === '.') {
            event.preventDefault();
            nhapSoHoacCham(key);
        } else if (key === '+') {
            event.preventDefault();
            nhapToanTu('+');
        } else if (key === '-') {
            event.preventDefault();
            nhapToanTu('−');
        } else if (key === '*') {
            event.preventDefault();
            nhapToanTu('×');
        } else if (key === '/') {
            event.preventDefault();
            nhapToanTu('÷');
        } else if (key === '%') {
            event.preventDefault();
            nhapToanTu('%');
        } else if (key === '(' || key === ')') {
            event.preventDefault();
            if (dangLoi || vuaTinhXong) {
                bieuThuc = '';
                vuaTinhXong = false;
                dangLoi = false;
            }
            bieuThuc += key;
            capNhatManHinh();
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            tinhKetQua();
        } else if (key === 'Backspace') {
            event.preventDefault();
            xoaMotKyTu();
        } else if (key === 'Escape' || key === 'Delete' || key === 'c' || key === 'C') {
            event.preventDefault();
            xoaSach();
        }
    });

    capNhatManHinh('0');
})();
