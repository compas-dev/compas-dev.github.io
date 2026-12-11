<p align="center">
  <a href="https://compas.dev">
    <img src="compas_default.png" alt="COMPAS" width="420">
  </a>
</p>

<p align="center">
  The source of <a href="https://compas.dev">compas.dev</a>, the website of the COMPAS framework for computation in Architecture, Engineering and Construction.
</p>

<p align="center">
  <a href="https://compas.dev">Website</a> ·
  <a href="https://compas.dev/docs/overview/introduction">Docs</a> ·
  <a href="https://compas.dev/compas/latest/reference/">API reference</a> ·
  <a href="https://forum.compas-framework.org/">Forum</a>
</p>

---

The site is built with [Nuxt](https://nuxt.com) and [Nuxt Content](https://content.nuxt.com) and published as static files. Most of it is Markdown and YAML under [`content/`](content/), so you can change a page without touching any code.

## Contributing without code

- **[News post](https://github.com/compas-dev/compas-dev.github.io/issues/new?template=news-post.yml)**: an event or announcement for the News page. A pull request with the post is created for you.
- **[Made with COMPAS](https://github.com/compas-dev/compas-dev.github.io/issues/new?template=made-with-compas.yml)**: a built project for the projects gallery. A pull request with the project page is created for you.
- **[Share your story](https://github.com/compas-dev/compas-dev.github.io/issues/new?template=testimonial.yml)**: how you use COMPAS. With your consent, we may quote you on the homepage.

A maintainer reviews every submission before it is published.

## Where things live

| Path | What it holds |
| --- | --- |
| `content/docs/` | The docs: overview, examples, cite & credit |
| `content/shadow/` | Tool-specific versions of docs pages (Rhino, Grasshopper, Blender, browser), shown by the tabs at the top of the docs |
| `content/news/` | News posts. Release posts are generated from compas releases every week |
| `content/projects/` | The "Made with COMPAS" gallery, one file per project |
| `content/packages/` | The Packages page, one file per package |
| `content/*.yml` | Homepage, Association, navigation and other page data |
| `content.config.ts` | The schema of every collection above |
| `app/` | Pages, components and styles |
| `scripts/` | Helpers used by the workflows and by hand |

## Running it locally

You need Node.js 22.

```bash
npm install
npm run dev        # http://localhost:3000
```

To build the static site the way production does:

```bash
npm run generate   # writes .output/public
npx serve .output/public
```

Run `npm run check:news` after adding or editing a news post.

## Deployment

- Every push to `main` deploys to [compas.dev](https://compas.dev) with GitHub Pages ([deploy-production.yml](.github/workflows/deploy-production.yml)).
- The same push updates [staging.compas.dev](https://staging.compas.dev), and every pull request from this repository gets its own preview URL on Cloudflare Pages ([deploy-staging.yml](.github/workflows/deploy-staging.yml)).

The package docs (compas.dev/compas, compas.dev/compas_fab, …) are published by each package's own repository.

## Logo

[`compas_default.png`](compas_default.png) is the COMPAS logo. Link to it at a stable URL:

```
https://raw.githubusercontent.com/compas-dev/compas-dev.github.io/main/compas_default.png
```

Badges for your own project's README are on [Show it on your project](https://compas.dev/docs/cite/show-it-on-your-project).
