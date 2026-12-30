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
    }

    document.querySelectorAll('.demo-form').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const feedback = form.querySelector('.form-feedback');
            if (feedback) feedback.textContent = 'Thanks — this demo form is ready to connect to your email or backend service.';
        });
    });
});