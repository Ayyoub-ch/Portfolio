// Gestion des modales de projet
function openProject(project) {
    const modal = document.getElementById(`modal-${project}`);
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.close-btn')?.focus();
}

function closeModal(project) {
    const modal = document.getElementById(`modal-${project}`);
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

function closeAllModals() {
    document.querySelectorAll('.modal.open').forEach((m) => m.classList.remove('open'));
    document.body.style.overflow = '';
}

// Fermer en cliquant en dehors du contenu de la modale
document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeAllModals();
    });
});

// Fermer avec Échap
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
});

// Menu de téléchargement des CV
document.querySelectorAll('.cv-menu').forEach((menu) => {
    const btn = menu.querySelector('button');
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.contains('open');
        closeCvMenus();
        if (!isOpen) {
            menu.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
    menu.querySelectorAll('.cv-list a').forEach((a) => a.addEventListener('click', closeCvMenus));
});

function closeCvMenus() {
    document.querySelectorAll('.cv-menu.open').forEach((m) => {
        m.classList.remove('open');
        m.querySelector('button').setAttribute('aria-expanded', 'false');
    });
}

document.addEventListener('click', closeCvMenus);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCvMenus();
});
