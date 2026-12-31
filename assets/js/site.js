const interactionStyles = document.createElement('link');
interactionStyles.rel = 'stylesheet';
interactionStyles.href = new URL('../css/interactions.css', document.currentScript.src).href;
document.head.append(interactionStyles);

document.addEventListener('DOMContentLoaded', () => {
    const stories = {
        'slow-mornings-better-days': {
            title: 'The quiet art of a slower morning',
            category: 'Living well',
            date: 'October 18, 2025',
            read: '6 min read',
            author: 'Maya Bennett',
            excerpt: 'A gentler start doesn’t need a perfect routine. It just needs a little room to breathe.',
            image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1400&q=85',
            alt: 'Soft morning light falling on a vase of flowers',
            body: [
                'Somewhere along the way, mornings became something to optimize. We stack habits, set earlier alarms, and measure a good start by how much we managed to get done before breakfast.',
                'But a slower morning is not another routine to master. It is a small invitation to notice what is already here: the first light on the wall, the kettle beginning to sing, a few minutes before the day asks anything of you.',
                'Start with one thing you can make unhurried. Leave your phone on the other side of the room. Make coffee sitting down. Open a window. Tiny rituals have a way of changing the shape of the hours that follow.',
                'You do not need to wake up earlier or buy anything new. You only need to choose one moment and let it be enough.'
            ]
        },
        'spaces-that-feel-like-home': {
            title: 'Making a space feel like you',
            category: 'Design',
            date: 'October 12, 2025',
            read: '4 min read',
            author: 'Theo Martin',
            excerpt: 'Forget the rules for a minute. The best rooms tell the story of the people who live in them.',
            image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
            alt: 'Warm, thoughtfully decorated living room',
            body: [
                'A home does not have to look finished to feel like yours. Often, the objects that matter most are the ones that arrived without a plan: a book from a friend, a chair found on a rainy afternoon, a photograph you keep moving from room to room.',
                'Begin with what you already love. Give those pieces a little breathing room, and let the rest of the space grow around them. A home is less a picture to get right than a collection of small decisions made over time.',
                'When in doubt, choose comfort over a trend. The rooms we remember are the ones that made us want to stay.'
            ]
        },
        'weekend-table-for-everyone': {
            title: 'A weekend table for everyone',
            category: 'Food & culture',
            date: 'October 5, 2025',
            read: '5 min read',
            author: 'Maya Bennett',
            excerpt: 'A big bowl, something warm from the oven, and no reason to rush the conversation.',
            image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85',
            alt: 'A colorful shared meal on a table',
            body: [
                'The nicest meals are not always the most complicated. Put something generous in the middle of the table, add bread if you have it, and invite people to help themselves.',
                'A weekend table can be a little mismatched. It can start late. It can include a dish brought by someone who insists it is nothing special. That is usually the dish everyone asks about.',
                'Make room for another chair. The food will take care of itself.'
            ]
        },
        'walk-without-a-destination': {
            title: 'Take the long way home',
            category: 'Living well',
            date: 'September 28, 2025',
            read: '3 min read',
            author: 'Theo Martin',
            excerpt: 'A small case for leaving the headphones at home and seeing where the afternoon goes.',
            image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
            alt: 'A peaceful path through a green landscape',
            body: [
                'A walk without a destination has no pace to keep and no route to finish. You can turn down a street just because you have not been down it before.',
                'Notice the little things that usually pass at the edge of your attention. A garden gate left open. The smell of rain. The place where the light changes on familiar buildings.',
                'Sometimes the long way home is simply a way to arrive a little more present.'
            ]
        }
    };

    const navToggle = document.querySelector('.site-nav .navbar-toggler');
    const navCollapse = document.querySelector('#siteNav');

    if (navToggle && navCollapse) {
        const closeNavigation = () => {
            navCollapse.classList.remove('show');
            navToggle.setAttribute('aria-expanded', 'false');
        };

        navToggle.addEventListener('click', () => {
            const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            navCollapse.classList.toggle('show', !isOpen);
            navToggle.setAttribute('aria-expanded', String(!isOpen));
        });
        navCollapse.querySelectorAll('.nav-link, .nav-cta').forEach((link) => {
            link.addEventListener('click', closeNavigation);
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeNavigation();
        });
    }

    const search = document.querySelector('#journal-search');
    const cards = [...document.querySelectorAll('.journal-item')];
    const empty = document.querySelector('#no-stories');
    const filters = [...document.querySelectorAll('[data-category-filter]')];
    const requestedCategory = new URLSearchParams(window.location.search).get('category') || 'all';
    let activeCategory = requestedCategory.trim().toLowerCase();
    if (activeCategory === 'all stories') activeCategory = 'all';

    const filterStories = () => {
        const query = search ? search.value.trim().toLowerCase() : '';
        let visible = 0;
        cards.forEach((card) => {
            const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
            const matchesSearch = (card.dataset.search || '').includes(query);
            card.hidden = !matchesCategory || !matchesSearch;
            visible += !card.hidden ? 1 : 0;
        });
        filters.forEach((filter) => {
            const selected = filter.dataset.categoryFilter === activeCategory;
            filter.classList.toggle('selected', selected);
            if (selected) filter.setAttribute('aria-current', 'true');
            else filter.removeAttribute('aria-current');
        });
        if (empty) empty.hidden = visible !== 0;
    };

    if (cards.length) filterStories();
    if (search) search.addEventListener('input', filterStories);

    const article = document.querySelector('#article-body');
    if (article) {
        const slug = new URLSearchParams(window.location.search).get('story');
        const story = stories[slug] || stories['slow-mornings-better-days'];
        const setText = (selector, value) => {
            const element = document.querySelector(selector);
            if (element) element.textContent = value;
        };
        setText('#article-title', story.title);
        setText('#article-category', story.category.toUpperCase());
        setText('#article-excerpt', story.excerpt);
        setText('#article-author', story.author);
        setText('#article-author-initial', story.author.charAt(0));
        setText('#article-date', story.date);
        setText('#article-read', story.read);
        document.title = `${story.title} | The Sunday Journal`;

        const image = document.querySelector('#article-image');
        if (image) {
            image.src = story.image;
            image.alt = story.alt;
        }

        const categoryLink = document.querySelector('#article-tag');
        if (categoryLink) {
            categoryLink.textContent = story.category;
            categoryLink.href = `journal.html?category=${encodeURIComponent(story.category)}`;
        }

        const tagList = article.querySelector('.article-tags');
        article.replaceChildren();
        story.body.forEach((paragraph, index) => {
            const element = document.createElement('p');
            if (index === 0) element.classList.add('drop-cap');
            element.textContent = paragraph;
            article.append(element);
        });
        const quote = document.createElement('blockquote');
        quote.textContent = '“There is no need to hurry toward a life you are already living.”';
        article.append(quote);
        const closing = document.createElement('p');
        closing.textContent = 'Keep what feels useful, leave what doesn’t, and come back whenever you need a little room to breathe.';
        article.append(closing);
        if (tagList) article.append(tagList);

        const shareLink = document.querySelector('[data-share-link]');
        if (shareLink) {
            shareLink.addEventListener('click', async (event) => {
                event.preventDefault();
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    shareLink.setAttribute('aria-label', 'Story link copied');
                } catch {
                    shareLink.setAttribute('aria-label', 'Copy this story link from the address bar');
                }
            });
        }
        const emailLink = document.querySelector('.article-share a[aria-label="Email this story"]');
        if (emailLink) emailLink.href = `mailto:?subject=${encodeURIComponent(story.title)}&body=${encodeURIComponent(window.location.href)}`;

        const commentStorageKey = 'sunday-journal-comments-v1';
        const commentSeeds = [
            { id: 'ella-morning', storySlug: 'slow-mornings-better-days', name: 'Ella Rivers', body: 'This felt like a little permission slip to start the day without rushing. I made my coffee by the window this morning and it really did feel different. Thank you for this lovely reminder.', date: '2 hours ago' },
            { id: 'jamie-home', storySlug: 'spaces-that-feel-like-home', name: 'Jamie Chen', body: 'I’ve been trying to make our new place feel less like a catalog and more like us. The idea of letting a room grow around the pieces we already love is exactly what I needed to hear.', date: 'Yesterday' },
            { id: 'alex-weekend', storySlug: 'weekend-table-for-everyone', name: 'Alex Morgan', body: 'Making this for friends this weekend. The “one more chair” part got me — we’ve got room for one more.', date: '2 days ago' },
            { id: 'riley-walk', storySlug: 'walk-without-a-destination', name: 'Riley Park', body: 'I took the headphones off for my walk today. I had forgotten how many small things there are to notice.', date: '3 days ago' }
        ];
        let comments = [];
        try {
            const savedComments = JSON.parse(window.localStorage.getItem(commentStorageKey));
            comments = Array.isArray(savedComments) ? savedComments : [];
        } catch {
            comments = [];
        }
        commentSeeds.forEach((seed) => {
            if (!comments.some((comment) => comment.id === seed.id)) comments.push({ ...seed, status: 'published' });
        });
        const saveComments = () => {
            try {
                window.localStorage.setItem(commentStorageKey, JSON.stringify(comments));
            } catch {
                feedback.textContent = 'Your note is shown for this visit, but this browser blocked local preview storage.';
            }
        };

        const section = document.createElement('section');
        section.className = 'article-comments container';
        section.id = 'article-comments';
        const heading = document.createElement('div');
        heading.className = 'article-comments-heading';
        const headingCopy = document.createElement('div');
        const eyebrow = document.createElement('span');
        eyebrow.className = 'eyebrow';
        eyebrow.textContent = 'A LITTLE CONVERSATION';
        const title = document.createElement('h2');
        title.textContent = 'Reader notes';
        headingCopy.append(eyebrow, title);
        const count = document.createElement('span');
        count.className = 'article-comment-count';
        heading.append(headingCopy, count);
        const list = document.createElement('div');
        list.className = 'article-comment-list';
        list.setAttribute('aria-live', 'polite');
        const form = document.createElement('form');
        form.className = 'article-comment-form';
        const formHeading = document.createElement('h3');
        formHeading.textContent = 'Leave a note';
        const nameLabel = document.createElement('label');
        nameLabel.htmlFor = 'reader-comment-name';
        nameLabel.textContent = 'Your name';
        const nameInput = document.createElement('input');
        nameInput.id = 'reader-comment-name';
        nameInput.name = 'name';
        nameInput.type = 'text';
        nameInput.autocomplete = 'name';
        nameInput.required = true;
        nameInput.placeholder = 'Name';
        nameLabel.append(nameInput);
        const bodyLabel = document.createElement('label');
        bodyLabel.htmlFor = 'reader-comment-body';
        bodyLabel.textContent = 'Your comment';
        const bodyInput = document.createElement('textarea');
        bodyInput.id = 'reader-comment-body';
        bodyInput.name = 'comment';
        bodyInput.rows = 5;
        bodyInput.required = true;
        bodyInput.placeholder = 'Share a thought about this story...';
        bodyLabel.append(bodyInput);
        const submit = document.createElement('button');
        submit.className = 'btn btn-ink';
        submit.type = 'submit';
        submit.innerHTML = 'Post your note <i class="bi bi-arrow-right" aria-hidden="true"></i>';
        const feedback = document.createElement('p');
        feedback.className = 'form-feedback';
        feedback.setAttribute('role', 'status');
        feedback.setAttribute('aria-live', 'polite');
        const formNote = document.createElement('small');
        formNote.textContent = 'Comments in this template preview are saved in this browser only.';
        form.append(formHeading, nameLabel, bodyLabel, submit, feedback, formNote);
        section.append(heading, list, form);

        const activeStorySlug = stories[slug] ? slug : 'slow-mornings-better-days';
        const renderComments = () => {
            const visibleComments = comments.filter((comment) => comment.storySlug === activeStorySlug && comment.status !== 'hidden');
            count.textContent = `${visibleComments.length} ${visibleComments.length === 1 ? 'note' : 'notes'}`;
            list.replaceChildren();
            if (!visibleComments.length) {
                const emptyMessage = document.createElement('p');
                emptyMessage.className = 'article-comments-empty';
                emptyMessage.textContent = 'Be the first to leave a thoughtful note.';
                list.append(emptyMessage);
                return;
            }
            visibleComments.forEach((comment) => {
                const card = document.createElement('article');
                card.className = 'reader-comment';
                const avatar = document.createElement('span');
                avatar.className = 'reader-comment-avatar';
                avatar.setAttribute('aria-hidden', 'true');
                avatar.textContent = (comment.name || 'R').charAt(0).toUpperCase();
                const copy = document.createElement('div');
                copy.className = 'reader-comment-copy';
                const byline = document.createElement('div');
                byline.className = 'reader-comment-byline';
                const author = document.createElement('strong');
                author.textContent = comment.name || 'Reader';
                const date = document.createElement('time');
                date.textContent = comment.date || 'Recently';
                byline.append(author, date);
                const text = document.createElement('p');
                text.textContent = comment.body;
                copy.append(byline, text);
                if (comment.reply) {
                    const reply = document.createElement('div');
                    reply.className = 'reader-comment-reply';
                    const replyLabel = document.createElement('strong');
                    replyLabel.textContent = 'A note from the editor';
                    const replyText = document.createElement('p');
                    replyText.textContent = comment.reply;
                    reply.append(replyLabel, replyText);
                    copy.append(reply);
                }
                card.append(avatar, copy);
                list.append(card);
            });
        };

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            comments.push({
                id: `reader-${Date.now()}`,
                storySlug: activeStorySlug,
                name: nameInput.value.trim(),
                body: bodyInput.value.trim(),
                date: 'Just now',
                status: 'published'
            });
            saveComments();
            renderComments();
            form.reset();
            if (!feedback.textContent) feedback.textContent = 'Your note has been added to this browser preview.';
        });
        article.closest('article').after(section);
        renderComments();
    }

    document.querySelectorAll('.demo-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const feedback = form.querySelector('.form-feedback');
            if (feedback) feedback.textContent = 'Thanks — this demo form is ready to connect to your email or backend service.';
        });
    });
});