const dialog = document.querySelector('.modal');
const detailContent = document.getElementById('detail-content');

for (const card of document.querySelectorAll('.card')) {
    card.addEventListener('click', () => {
        const template = document.getElementById(card.dataset.detail);
        const thumbnail = card.querySelector('.card-thumbnail').cloneNode();
        detailContent.replaceChildren(thumbnail, template.content.cloneNode(true));
        dialog.showModal();
        dialog.scrollTop = 0;
    });
}

let startedOnBackdrop = false;

dialog.addEventListener('pointerdown', (event) => {
    startedOnBackdrop = event.target === dialog;
});

dialog.addEventListener('click', (event) => {
    if (startedOnBackdrop && event.target === dialog) {
        dialog.close();
    }
    startedOnBackdrop = false;
});
