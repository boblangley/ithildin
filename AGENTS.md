# Ithildin

A static site generator that turns one or more git repositories into a browsable HTML site of their code and documentation. It ships as the `@boblangley/ithildin` package and as the composite GitHub Action in `ithildin-action/`.

## Why this exists

*Draft for the owner's approval.*

- Read and share a repository's code and documentation without a code hosting service or an application server.
- Show several repositories together as one site.

## Outcomes

*Draft for the owner's approval.*

- One command, or one GitHub Action step, turns repositories into static files that any static host can serve.
- Source files are syntax-highlighted, and Markdown renders as GitHub-flavored Markdown with links between files working.
- Other tools can assemble the repository index from each repository's metadata, against a published manifest schema.

## Glossary

- [Manifest](docs/terms/manifest.yml): `manifest.json`, the list of repositories the root index shows.
- [Repository metadata](docs/terms/repository-metadata.yml): the `metadata.json` written for one repository.
- [Slug](docs/terms/slug.yml): a repository's name in the site, taken from its folder's name.
- [Theme](docs/terms/theme.yml): one of the stylesheets a visitor can switch between.

## Orient

```tree
.
├── bin/              # The CLI entry point
├── src/              # The generator, HTML templates and manifest schema
│   └── styles/themes/  # One hand-written stylesheet per theme
├── scripts/          # The smoke test, this repository's own site build and the license check
├── ithildin-action/  # The composite GitHub Action
└── docs/terms/       # The glossary's terms
```

- Checks: `task check`. [CONTRIBUTING.md](CONTRIBUTING.md) has the rest.
- `dist/` is generated output. Change `src/` and rebuild.

## Thar be Dragons

- `generateSite` deletes the whole output folder before writing. Never run it with an output path that is, or contains, anything to keep: `--out .` deletes the repository.
- Pushing a `X.Y.Z` tag publishes the package.
- A new theme is listed in `THEMES` and `SHIKI_THEMES` in `src/generator.js`, needs its stylesheet in `src/styles/themes/`, and is named in `scripts/smoke-test.js`.
