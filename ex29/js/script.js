const phanTrang = document.getElementById('phanTrang');

if (phanTrang) {
    const cacTrang = Array.from(phanTrang.querySelectorAll('li[data-page]'));
    const nutTruoc = phanTrang.querySelector('li[data-nav="prev"]');
    const nutSau = phanTrang.querySelector('li[data-nav="next"]');
    let trangHienTai = 1;
    const tongSoTrang = cacTrang.length;

    function capNhatTrang(soTrang) {
        trangHienTai = Math.min(Math.max(soTrang, 1), tongSoTrang);

        cacTrang.forEach((li) => {
            const trang = Number(li.dataset.page);
            const link = li.querySelector('a.page-link');
            const dangChon = trang === trangHienTai;
            li.classList.toggle('active', dangChon);
            if (link) {
                if (dangChon) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            }
        });

        if (nutTruoc) {
            const laDau = trangHienTai === 1;
            nutTruoc.classList.toggle('disabled', laDau);
            const linkTruoc = nutTruoc.querySelector('a.page-link');
            if (linkTruoc) {
                linkTruoc.setAttribute('aria-disabled', laDau ? 'true' : 'false');
                linkTruoc.tabIndex = laDau ? -1 : 0;
            }
        }

        if (nutSau) {
            const laCuoi = trangHienTai === tongSoTrang;
            nutSau.classList.toggle('disabled', laCuoi);
            const linkSau = nutSau.querySelector('a.page-link');
            if (linkSau) {
                linkSau.setAttribute('aria-disabled', laCuoi ? 'true' : 'false');
                linkSau.tabIndex = laCuoi ? -1 : 0;
            }
        }
    }

    phanTrang.addEventListener('click', (event) => {
        const link = event.target.closest('a.page-link');
        if (!link) {
            return;
        }
        event.preventDefault();

        const li = link.closest('li.page-item');
        if (!li || li.classList.contains('disabled')) {
            return;
        }

        if (li.dataset.page) {
            capNhatTrang(Number(li.dataset.page));
        } else if (li.dataset.nav === 'prev') {
            capNhatTrang(trangHienTai - 1);
        } else if (li.dataset.nav === 'next') {
            capNhatTrang(trangHienTai + 1);
        }
    });
}
