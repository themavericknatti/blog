const interactionStyles = document.createElement('link');
interactionStyles.rel = 'stylesheet';
interactionStyles.href = new URL('../css/interactions.css', document.currentScript.src).href;
document.head.append(interactionStyles);

document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('#adminSidebar');
    const toggle = document.querySelector('[data-admin-menu-toggle]');
    const close = document.querySelector('[data-admin-menu-close]');
    const toast = document.querySelector('#adminToast');
    const commentStorageKey = 'sunday-journal-comments-v1';
    let toastTimer;
    let openMenu = null;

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

    const readComments = () => {
        try {
            const comments = JSON.parse(window.localStorage.getItem(commentStorageKey));
            return Array.isArray(comments) ? comments : [];
        } catch {
            return [];
        }
    };
    const saveComments = (comments) => {
        try {
            window.localStorage.setItem(commentStorageKey, JSON.stringify(comments));
        } catch {
            showToast('This browser blocked local preview storage.');
        }
    };
    const commentCards = [...document.querySelectorAll('.comment-card')];
    const commentSeeds = [
        { id: 'ella-morning', storySlug: 'slow-mornings-better-days' },
        { id: 'jamie-home', storySlug: 'spaces-that-feel-like-home' },
        { id: 'alex-weekend', storySlug: 'weekend-table-for-everyone' },
        { id: 'riley-walk', storySlug: 'walk-without-a-destination' }
    ];
    if (commentCards.length) {
        const comments = readComments();
        let changed = false;
        commentCards.forEach((card, index) => {
            const seed = commentSeeds[index];
            if (seed && !comments.some((comment) => comment.id === seed.id)) {
                comments.push({
                    ...seed,
                    name: card.querySelector('.comment-byline strong')?.textContent.trim() || 'Reader',
                    body: card.querySelector('.comment-content > p')?.textContent.trim() || '',
                    date: card.querySelector('.comment-byline time')?.textContent.trim() || 'Recently',
                    status: 'published'
                });
                changed = true;
            }
        });
        if (changed) saveComments(comments);
    }

    const updateCommentStatus = (card, status) => {
        const seed = commentSeeds[commentCards.indexOf(card)];
        if (!seed) return;
        const comments = readComments();
        const comment = comments.find((item) => item.id === seed.id);
        if (comment) {
            comment.status = status;
            saveComments(comments);
        }
        card.classList.toggle('comment-hidden', status === 'hidden');
        showToast(status === 'hidden' ? 'Comment hidden in this preview.' : 'Comment approved in this preview.');
    };

    const showReplyForm = (card) => {
        let form = card.querySelector('.comment-reply-form');
        if (form) {
            form.hidden = !form.hidden;
            if (!form.hidden) form.querySelector('textarea').focus();
            return;
        }

        const seed = commentSeeds[commentCards.indexOf(card)];
        const comment = readComments().find((item) => item.id === seed?.id);
        form = document.createElement('form');
        form.className = 'comment-reply-form';
        const label = document.createElement('label');
        label.textContent = `Reply to ${card.querySelector('.comment-byline strong')?.textContent.trim() || 'reader'}`;
        const textarea = document.createElement('textarea');
        textarea.rows = 3;
        textarea.required = true;
        textarea.placeholder = 'Write a thoughtful reply...';
        textarea.value = comment?.reply || '';
        label.append(textarea);
        const actions = document.createElement('div');
        actions.className = 'reply-form-actions';
        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 'comment-action quiet-action';
        cancel.textContent = 'Cancel';
        cancel.addEventListener('click', () => { form.hidden = true; });
        const submit = document.createElement('button');
        submit.type = 'submit';
        submit.className = 'comment-action approve';
        submit.innerHTML = '<i class="bi bi-send" aria-hidden="true"></i> Send reply';
        actions.append(cancel, submit);
        form.append(label, actions);
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const comments = readComments();
            const savedComment = comments.find((item) => item.id === seed?.id);
            if (savedComment) {
                savedComment.reply = textarea.value.trim();
                saveComments(comments);
            }
            let reply = card.querySelector('.admin-comment-reply');
            if (!reply) {
                reply = document.createElement('p');
                reply.className = 'admin-comment-reply';
                card.querySelector('.comment-content').append(reply);
            }
            reply.textContent = `Your reply: ${textarea.value.trim()}`;
            form.hidden = true;
            showToast('Reply saved in this browser preview.');
        });
        card.querySelector('.comment-content').append(form);
        form.querySelector('textarea').focus();
    };

    document.querySelectorAll('.comment-card').forEach((card, index) => {
        const seed = commentSeeds[index];
        const comment = readComments().find((item) => item.id === seed?.id);
        if (comment?.status === 'hidden') card.classList.add('comment-hidden');
        if (comment?.reply) {
            const reply = document.createElement('p');
            reply.className = 'admin-comment-reply';
            reply.textContent = `Your reply: ${comment.reply}`;
            card.querySelector('.comment-content').append(reply);
        }
        card.querySelectorAll('.comment-action').forEach((button) => {
            if (button.textContent.includes('Reply')) {
                button.removeAttribute('data-demo-action');
                button.addEventListener('click', () => showReplyForm(card));
            } else if (button.classList.contains('approve')) {
                button.removeAttribute('data-demo-action');
                button.addEventListener('click', () => updateCommentStatus(card, 'published'));
            } else if (button.classList.contains('quiet-action')) {
                button.removeAttribute('data-demo-action');
                button.addEventListener('click', () => updateCommentStatus(card, card.classList.contains('comment-hidden') ? 'published' : 'hidden'));
            }
        });
    });

    const actionMenuItems = (trigger) => {
        const commentCard = trigger.closest('.comment-card');
        if (commentCard) {
            const seed = commentSeeds[commentCards.indexOf(commentCard)];
            const comment = readComments().find((item) => item.id === seed?.id);
            return [
                { label: 'Reply', action: () => showReplyForm(commentCard) },
                { label: comment?.status === 'hidden' ? 'Approve comment' : 'Hide comment', action: () => updateCommentStatus(commentCard, comment?.status === 'hidden' ? 'published' : 'hidden') }
            ];
        }

        const category = trigger.closest('.category-admin-card');
        if (category) {
            const name = category.querySelector('h3')?.textContent.trim() || 'Category';
            return [
                { label: 'Edit category', action: () => showToast('Category editing is a preview only.') },
                { label: 'View stories', href: `../journal.html?category=${encodeURIComponent(name)}` },
                { label: 'Archive category', action: () => showToast('Archiving is a preview only.') }
            ];
        }

        const row = trigger.closest('tr');
        const title = row?.querySelector('.table-story strong')?.textContent.trim() || 'story';
        const slug = ({
            'The quiet art of a slower morning': 'slow-mornings-better-days',
            'Making a space feel like you': 'spaces-that-feel-like-home',
            'A weekend table for everyone': 'weekend-table-for-everyone',
            'Take the long way home': 'walk-without-a-destination'
        })[title];
        const items = [];
        const editHref = trigger.getAttribute('href');
        if (editHref && editHref !== '#') items.push({ label: 'Edit story', href: editHref });
        if (slug) items.push({ label: 'Preview story', href: `../article.html?story=${slug}` });
        items.push({ label: 'Duplicate story', action: () => showToast('Duplicating a story is a preview only.') });
        items.push({ label: 'Archive story', action: () => showToast('Archiving a story is a preview only.') });
        return items;
    };

    const closeActionMenu = (restoreFocus = false) => {
        if (!openMenu) return;
        const { menu, trigger } = openMenu;
        menu.remove();
        trigger.setAttribute('aria-expanded', 'false');
        trigger.removeAttribute('aria-controls');
        openMenu = null;
        if (restoreFocus) trigger.focus();
    };

    document.querySelectorAll('.table-more').forEach((trigger, index) => {
        trigger.setAttribute('aria-haspopup', 'menu');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (openMenu?.trigger === trigger) {
                closeActionMenu();
                return;
            }
            closeActionMenu();
            const menu = document.createElement('div');
            menu.className = 'admin-action-menu';
            menu.id = `admin-action-menu-${index + 1}`;
            menu.setAttribute('role', 'menu');
            actionMenuItems(trigger).forEach((item) => {
                const menuItem = document.createElement(item.href ? 'a' : 'button');
                menuItem.className = 'admin-action-menu-item';
                menuItem.setAttribute('role', 'menuitem');
                menuItem.textContent = item.label;
                if (item.href) menuItem.href = item.href;
                else {
                    menuItem.type = 'button';
                    menuItem.addEventListener('click', () => {
                        closeActionMenu();
                        item.action();
                    });
                }
                menuItem.addEventListener('click', () => closeActionMenu());
                menu.append(menuItem);
            });
            document.body.append(menu);
            trigger.setAttribute('aria-controls', menu.id);
            trigger.setAttribute('aria-expanded', 'true');
            const rect = trigger.getBoundingClientRect();
            const menuRect = menu.getBoundingClientRect();
            const top = rect.bottom + menuRect.height + 8 < window.innerHeight ? rect.bottom + 5 : Math.max(8, rect.top - menuRect.height - 5);
            const left = Math.max(8, Math.min(rect.right - menuRect.width, window.innerWidth - menuRect.width - 8));
            menu.style.top = `${top}px`;
            menu.style.left = `${left}px`;
            openMenu = { menu, trigger };
            menu.querySelector('[role="menuitem"]')?.focus();
        });
    });

    document.addEventListener('click', (event) => {
        if (openMenu && !openMenu.menu.contains(event.target) && !openMenu.trigger.contains(event.target)) closeActionMenu();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeActionMenu(true);
    });

    document.querySelectorAll('[data-demo-action]:not(.comment-action):not(.table-more)').forEach((button) => {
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