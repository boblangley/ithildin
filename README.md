[![CI](https://github.com/boblangley/ithildin/actions/workflows/ci.yml/badge.svg)](https://github.com/boblangley/ithildin/actions/workflows/ci.yml)

# Ithildin

Generate a static site from a git repository.

Browse the code and documentation of one or more repositories as static HTML that any static host can serve.

## Features

- A file tree for each repository, with syntax-highlighted source and rendered GitHub-flavored Markdown
- Several repositories in one site, grouped by category on an index page
- Five themes: **parchment** (default), **obsidian**, **arctic**, **ember** and **terminal**, which visitors can switch between
- A `metadata.json` file for each repository and a JSON schema for the manifest, so you can assemble the index however you like
- A GitHub Action that builds the site and uploads it as a workflow artifact

## Install

From GitHub Packages, which asks for a classic personal access token with `read:packages` as the password when you log in:

```sh
npm login --scope=@boblangley --auth-type=legacy --registry=https://npm.pkg.github.com
npm install --global @boblangley/ithildin
```

As a GitHub Action, in a workflow step (see the [action's README](ithildin-action/README.md)):

```yaml
- uses: boblangley/ithildin/ithildin-action@main
```

From source:

```sh
git clone https://github.com/boblangley/ithildin.git
cd ithildin
npm ci --omit=dev
```

## Prerequisites

- [Node.js](https://nodejs.org) 22 or later.
- [Git](https://git-scm.com), so that files your repository ignores are left out of the site.

## Quickstart

This builds the site for Ithildin's own source. Open `dist/ithildin/index.html` in a browser when it finishes.

```sh
git clone https://github.com/boblangley/ithildin.git
cd ithildin
npm ci --omit=dev
node bin/ithildin.js --repo . --out dist
```

> [!WARNING]
> Ithildin deletes the `--out` folder before it writes to it. Never point `--out` at a folder that holds anything you want to keep.

## Usage

```sh
ithildin --repo <path> [--repo <path> ...] --out <folder> [options]
```

| Option | Sets |
|---|---|
| `--repo <path>` | A repository to include; repeat it for several |
| `--out <path>` | The folder to write the site to, which is deleted first |
| `--theme <name>` | The default theme: `parchment`, `obsidian`, `arctic`, `ember` or `terminal` |
| `--description <text>` | The repository description written to `metadata.json` |
| `--categories <json-array-or-csv>`, `--category <name>` | Categories for the repository |
| `--tags <json-array-or-csv>`, `--tag <name>` | Tags for the repository |

## The repository index

The generated root `index.html` reads `manifest.json` from the same folder, groups repositories by category, and shows `No repositories found.` when the manifest is missing or invalid. The CLI does not write `manifest.json`: it writes `<slug>/metadata.json` for each repository, and `manifest.schema.json` to describe the manifest you assemble from them. Browsers block the index from reading the manifest over `file://`, so serve the folder to use it.

## Credits

- [Shiki](https://shiki.style) highlights source code.
- [remark](https://github.com/remarkjs/remark), [remark-gfm](https://github.com/remarkjs/remark-gfm) and [remark-html](https://github.com/remarkjs/remark-html) render Markdown.
- [Alpine.js](https://alpinejs.dev) drives the file tree.
- The themes load their fonts from [Google Fonts](https://fonts.google.com).
