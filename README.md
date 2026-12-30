# The Sunday Journal — HTML blog template

A responsive, framework-ready blog template built with HTML, CSS, and vanilla JavaScript. It includes public-facing pages and a separate admin workspace with sample content. No PHP or build step is required.

## Pages

- `index.html` — homepage and featured stories
- `journal.html` — story listing with category filters and client-side search
- `article.html?story=slow-mornings-better-days` — sample article page; choose any story slug linked from the journal
- `about.html` and `contact.html` — about and contact pages
- `admin/login.html` — sign-in screen template
- `admin/index.html` — editor dashboard
- `admin/posts.html` and `admin/editor.html` — post list and editor
- `admin/comments.html`, `admin/categories.html`, and `admin/settings.html` — admin management screens

## Preview locally

Open `index.html` directly in a browser, or serve this folder with any static file server. For example, with Node.js installed:

```powershell
npx --yes serve .
```

Bootstrap, Bootstrap Icons, Google Fonts, and sample images are loaded from external URLs, so those assets need an internet connection.

## Template notes

Sample article content and query-string selection are defined in `assets/js/site.js`. The contact/newsletter forms and admin save, sign-in, and management controls are front-end previews only; they do not store data or authenticate users. Connect your framework’s routing, backend, validation, authorization, and persistence before using this as a live blog.