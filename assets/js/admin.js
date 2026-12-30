document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('#adminSidebar');
    const toggle = document.querySelector('[data-admin-menu-toggle]');
    const close = document.querySelector('[data-admin-menu-close]');
    const toast = document.querySelector('#adminToast');
    let toastTimer;

    const closeMenu = () => {
        document.body.classList.remove('sidebar-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    };

    if (toggle && sidebar) {
        toggle.addEventListener('click', () => {
            const open = !document.body.classList.contains('sidebar-open');
            document.body.classList.toggle('sidebar-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        });
    }
    if (close) close.addEventListener('click', closeMenu);
    if (sidebar) sidebar.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2800);
    };

    document.querySelectorAll('[data-demo-action]').forEach((button) => {
        button.addEventListener('click', (event) => {
            if (button.tagName === 'A') event.preventDefault();
            showToast(button.dataset.demoAction || 'This control is a template preview.');
        });
    });

    document.querySelectorAll('.demo-admin-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const feedback = form.querySelector('.form-feedback');
            if (feedback) feedback.textContent = 'Preview only — connect this form to your application to save changes.';
            showToast('Preview only — no changes were saved.');
        });
    });

    const search = document.querySelector('#adminPostSearch');
    const rows = [...document.querySelectorAll('#adminPostsTable tbody tr')];
    if (search) {
        search.addEventListener('input', () => {
            const query = search.value.trim().toLowerCase();
            rows.forEach((row) => { row.hidden = !row.dataset.postSearch.includes(query); });
        });
    }
});