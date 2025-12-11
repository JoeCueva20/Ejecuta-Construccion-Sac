document.addEventListener('DOMContentLoaded', () => {

    const proyectosLink = document.getElementById('proyectosLink');
    const modal = document.getElementById('modalProyectos');
    const cerrarModal = document.getElementById('cerrarModal');
    const btnNo = document.getElementById('btnNo');

    function openModal() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    proyectosLink.addEventListener('click', e => {
        e.preventDefault();
        openModal();
    });

    cerrarModal.addEventListener('click', closeModal);
    btnNo.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });
});

