const md = document.getElementById('md');
const mdTitle = document.getElementById('mdTitle');
const mdBody = document.getElementById('mdBody');

if (md && mdTitle && mdBody) {
    md.addEventListener('show.bs.dialog', (event) => {
        const nut = event.relatedTarget;
        if (!nut) {
            return;
        }
        mdTitle.textContent = nut.getAttribute('data-title') || 'Thông tin chi tiết';
        mdBody.textContent = nut.getAttribute('data-info') || '';
    });
}
