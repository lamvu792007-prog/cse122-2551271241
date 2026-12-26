(function () {
    'use strict';

    const danhSachKyQuan = [
        {
            soThuTu: 1,
            ten: 'Vịnh Hạ Long',
            moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
            hinhAnh: 'images/1-vinh-ha-long.jpg'
        },
        {
            soThuTu: 2,
            ten: 'Hang Sơn Đoòng',
            moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
            hinhAnh: 'images/2-son-doong.jpg'
        },
        {
            soThuTu: 3,
            ten: 'Thác Bản Giốc',
            moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
            hinhAnh: 'images/3-thac-ban-gioc.jpg'
        },
        {
            soThuTu: 4,
            ten: 'Fansipan',
            moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
            hinhAnh: 'images/4-fansipan.jpg'
        },
        {
            soThuTu: 5,
            ten: 'Đồng bằng sông Cửu Long',
            moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
            hinhAnh: 'images/5-mekong.jpg'
        },
        {
            soThuTu: 6,
            ten: 'Động Phong Nha',
            moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
            hinhAnh: 'images/6-phong-nha.jpg'
        }
    ];

    const elLuoi = document.getElementById('luoi-ky-quan');

    function taoTheKyQuan(kyQuan) {
        const article = document.createElement('article');
        article.className = 'the';

        const img = document.createElement('img');
        img.src = kyQuan.hinhAnh;
        img.alt = kyQuan.ten;
        img.loading = 'lazy';

        const noiDung = document.createElement('div');
        noiDung.className = 'noi-dung-the';

        const tieuDe = document.createElement('h2');
        tieuDe.textContent = kyQuan.soThuTu + '. ' + kyQuan.ten;

        const moTa = document.createElement('p');
        moTa.textContent = kyQuan.moTa;

        noiDung.appendChild(tieuDe);
        noiDung.appendChild(moTa);

        article.appendChild(img);
        article.appendChild(noiDung);

        return article;
    }

    function ketXuatDanhSach() {
        if (!elLuoi) {
            return;
        }
        const fragment = document.createDocumentFragment();
        danhSachKyQuan.forEach(function (kyQuan) {
            fragment.appendChild(taoTheKyQuan(kyQuan));
        });
        elLuoi.textContent = '';
        elLuoi.appendChild(fragment);
    }

    ketXuatDanhSach();
})();
