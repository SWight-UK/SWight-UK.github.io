# SWight-UK — personal site

A lightweight personal portfolio built with plain HTML, CSS and a little
JavaScript. No build step is required, and the content works without JavaScript.

| Path | Content |
| --- | --- |
| `index.html` | Home page and project cards |
| `projects/` | Project pages |
| `how-i-build.html` | Spec-driven development |
| `notes/` | Notes; add new posts here and list them in `notes/index.html` |
| `styles.css` | Shared styles and theme colours |
| `theme.js` | Theme slider, mobile menu and project filters |
| `assets/` | Screenshots and images |

The header is repeated in each page, so update them all when navigation changes.
To add a theme, add a `:root[data-theme="..."]` block in `styles.css` and an
entry in the `themes` list in `theme.js`. To make a project card filterable, set
its `data-tags` to `powershell`, `web` and/or `games`.

To preview, open `index.html` in a browser.
