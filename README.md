# kuberoot-site

Website and documentation for [KubeRoot](https://github.com/bhatnagar-afk-dev/kuberoot), served with GitHub Pages at <https://kuberoot.in>.

Built with [Astro Starlight](https://starlight.astro.build/). It does two things:

- Serves the site: the home page (`/`), the documentation (`/docs/`) and the about page (`/about/`).
- Serves the Go vanity import path `kuberoot.in/kuberoot` from `public/kuberoot/index.html`, so `go get kuberoot.in/kuberoot` resolves to the GitHub repository via its `go-import` and `go-source` meta tags.

## Layout

```
astro.config.mjs            site title, sidebar, header links
src/content/docs/index.mdx  home page
src/content/docs/about.mdx  about page
src/content/docs/docs/      documentation pages (Markdown/MDX)
src/components/             header link override
src/styles/custom.css       accent colours
public/                     copied as-is: CNAME, Go vanity import page
```

To add a page, create a `.md` file under `src/content/docs/docs/<section>/` with a `title` and `description` in its frontmatter. It appears in the sidebar automatically; set `sidebar.order` to position it.

## Develop locally

Requires Node.js 20 or later.

```sh
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # static site in ./dist
npm run preview   # serve ./dist
```

Check the vanity import after a build:

```sh
npm run preview &
curl -s 'http://localhost:4321/kuberoot/?go-get=1' | grep go-import
```

## Deploy

`.github/workflows/deploy.yml` builds every pull request and deploys `main` to GitHub Pages. In the repository's **Settings → Pages**, the source must be set to **GitHub Actions**.

## Keep the go-import tag in sync

The `go-import` meta tag in `public/kuberoot/index.html` must match the module path declared in the main repo's `go.mod` (`kuberoot.in/kuberoot`) and point at the correct repository. If the module path or repo location changes, update this file in the same change. Each additional import path (for example a new module) needs its own page with a matching tag. CI fails the build if the tag is missing.

## Licence

[Apache-2.0](LICENSE)
