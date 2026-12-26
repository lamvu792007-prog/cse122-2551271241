(function () {
    'use strict';

    const formViec = document.getElementById('form-viec');
    const inputViec = document.getElementById('nhap-viec');
    const ulDanhSach = document.getElementById('danh-sach');
    const elChanTrang = document.getElementById('chan-trang');

    let maTiepTheo = 4;
    let danhSachViec = [
        { id: 1, ten: 'Đọc chương HTML5 cơ bản', done: true },
        { id: 2, ten: 'Làm bài tập CSS Grid', done: false },
        { id: 3, ten: 'Quay video OBS nộp bài', done: false }
    ];

    function capNhatBoDem() {
        const soChuaXong = danhSachViec.filter(function (viec) {
            return !viec.done;
        }).length;
        elChanTrang.textContent = 'Còn ' + soChuaXong + ' việc chưa hoàn thành';
    }

    function taoPhanTuViec(viec) {
        const li = document.createElement('li');
        li.dataset.id = String(viec.id);
        if (viec.done) {
            li.classList.add('done');
        }

        const oKiem = document.createElement('span');
        oKiem.className = 'o-kiem';
        oKiem.setAttribute('role', 'checkbox');
        oKiem.setAttribute('aria-checked', viec.done ? 'true' : 'false');
        oKiem.setAttribute('aria-label', 'Đánh dấu hoàn thành: ' + viec.ten);

        const tenViec = document.createElement('span');
        tenViec.className = 'ten-viec';
        tenViec.textContent = viec.ten;

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';
        nutXoa.setAttribute('aria-label', 'Xoá công việc: ' + viec.ten);

        li.appendChild(oKiem);
        li.appendChild(tenViec);
        li.appendChild(nutXoa);

        return li;
    }

    function ketXuatDanhSach() {
        const fragment = document.createDocumentFragment();

        if (danhSachViec.length === 0) {
            const liTrong = document.createElement('li');
            liTrong.className = 'trong';
            liTrong.textContent = 'Chưa có công việc nào. Hãy thêm việc mới ở trên!';
            fragment.appendChild(liTrong);
        } else {
            danhSachViec.forEach(function (viec) {
                fragment.appendChild(taoPhanTuViec(viec));
            });
        }

        ulDanhSach.textContent = '';
        ulDanhSach.appendChild(fragment);
        capNhatBoDem();
    }

    function themViecMoi(ten) {
        const noiDung = ten.trim();
        if (!noiDung) {
            return;
        }
        danhSachViec.push({
            id: maTiepTheo++,
            ten: noiDung,
            done: false
        });
        ketXuatDanhSach();
    }

    function doiTrangThaiViec(id) {
        for (let i = 0; i < danhSachViec.length; i++) {
            if (danhSachViec[i].id === id) {
                danhSachViec[i].done = !danhSachViec[i].done;
                break;
            }
        }
        ketXuatDanhSach();
    }

    function xoaViec(id) {
        danhSachViec = danhSachViec.filter(function (viec) {
            return viec.id !== id;
        });
        ketXuatDanhSach();
    }

    formViec.addEventListener('submit', function (event) {
        event.preventDefault();
        const noiDung = inputViec.value.trim();
        if (!noiDung) {
            inputViec.focus();
            return;
        }
        themViecMoi(noiDung);
        inputViec.value = '';
        inputViec.focus();
    });

    ulDanhSach.addEventListener('click', function (event) {
        const li = event.target.closest('li[data-id]');
        if (!li) {
            return;
        }
        const id = Number(li.dataset.id);

        if (event.target.closest('.nut-xoa')) {
            xoaViec(id);
            return;
        }

        doiTrangThaiViec(id);
    });

    ketXuatDanhSach();
})();
