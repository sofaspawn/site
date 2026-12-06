# Hardik’s portfolio

Run `npm ci` and `npm run dev` for local editing. To test the GitHub Pages path, run `PAGES_BASE_PATH=/site/ npm run build`. The deployment workflow reads the current base path from GitHub Pages. After a repository rename, run the workflow again to regenerate links and asset paths.

## Projects and notes

- Add a Markdown file under `src/content/projects/` using an existing case study as a template. The filename becomes the URL slug, and `order` controls its place on the project list. Set `draft: true` to exclude a case study from the site. Keep private material outside the public repository.
- Copy `src/content/writing/draft-template.md` for a note. Use H2 and H3 headings below the generated H1, fenced code with a language for highlighting, and links for technical references. Include diagrams as Markdown images with descriptive alt text. Store image files next to the Markdown that references them so Astro resolves them for the deployment path.
- To publish a note, set a real `published` date and change `draft` to `false`. Set `updated` when the article changes substantively. Keep the filename stable after publishing. Drafts and future-dated posts are excluded from routes and the sitemap. Add `relatedProjects: [zmux]` to link a note and project in both directions.

## Search verification

The GitHub Pages workflow reads the optional repository variables `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` for HTML meta-tag verification. After setting them, deploy again and complete verification in the relevant service.

Submit the sitemap at `https://sofaspawn.github.io/site/sitemap.xml` using a property that covers that URL. Robots directives are only read from the host root, so the generated project-level `robots.txt` cannot configure crawler behaviour for `sofaspawn.github.io`.
