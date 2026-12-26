(function () {
    'use strict';

    const elDongHo = document.getElementById('dong-ho');
    const elLoiChao = document.getElementById('loi-chao');

    function taiTruocAnh() {
        const danhSachAnh = ['images/haicham.gif'];
        for (let i = 0; i <= 9; i++) {
            danhSachAnh.push('images/0' + i + '.gif');
        }
        danhSachAnh.forEach(function (duongDan) {
            const img = new Image();
            img.src = duongDan;
        });
    }

    function taoTheAnhSo(chuSo) {
        return '<img src="images/0' + chuSo + '.gif" alt="' + chuSo + '">';
    }

    function taoTheHaiCham(laGiayLe) {
        const lopMo = laGiayLe ? ' mo' : '';
        return '<img class="dau-hai-cham' + lopMo + '" src="images/haicham.gif" alt=":">';
    }

    function layLoiChaoTheoGio(gio) {
        if (gio < 12) {
            return 'Chào buổi sáng!';
        }
        if (gio < 18) {
            return 'Chào buổi chiều!';
        }
        return 'Chào buổi tối!';
    }

    function capNhat() {
        const hienTai = new Date();
        const gio = hienTai.getHours();
        const phut = hienTai.getMinutes();
        const giay = hienTai.getSeconds();

        const gioChuc = Math.floor(gio / 10);
        const gioDonVi = gio % 10;
        const phutChuc = Math.floor(phut / 10);
        const phutDonVi = phut % 10;
        const giayChuc = Math.floor(giay / 10);
        const giayDonVi = giay % 10;

        const laGiayLe = giay % 2 === 1;
        const theHaiCham = taoTheHaiCham(laGiayLe);

        const chuoiHtml =
            taoTheAnhSo(gioChuc) +
            taoTheAnhSo(gioDonVi) +
            theHaiCham +
            taoTheAnhSo(phutChuc) +
            taoTheAnhSo(phutDonVi) +
            theHaiCham +
            taoTheAnhSo(giayChuc) +
            taoTheAnhSo(giayDonVi);

        elDongHo.innerHTML = chuoiHtml;
        elDongHo.setAttribute(
            'aria-label',
            '' + gioChuc + gioDonVi + ':' + phutChuc + phutDonVi + ':' + giayChuc + giayDonVi
        );

        const loiChaoMoi = layLoiChaoTheoGio(gio);
        if (elLoiChao.textContent !== loiChaoMoi) {
            elLoiChao.textContent = loiChaoMoi;
        }
    }

    taiTruocAnh();
    capNhat();
    setInterval(capNhat, 1000);
})();
