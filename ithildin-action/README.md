# ithildin-action

Composite GitHub Action to build Ithildin static output and upload `dist` as a workflow artifact.

## Inputs

- `repository` (default `.`)
- `description`
- `categories` (`["category-a","category-b"]` or `category-a,category-b`)
- `tags` (`["tag-a","tag-b"]` or `tag-a,tag-b`)
- `theme` — visual theme: `parchment` (default), `obsidian`, `arctic`, `ember`, `terminal`
- `output` (default `dist`)

## Usage

```yaml
- uses: actions/checkout@v7
- uses: boblangley/ithildin/ithildin-action@main
  with:
    repository: .
    description: Static site generator for browsing git repositories.
    categories: '["tools","documentation"]'
    tags: '["git","source-code"]'
    theme: parchment
    output: dist
```

The action switches the job to the Node.js version it builds with, which later steps in the job also get. It deletes the `output` folder before writing to it.

The action writes `<slug>/metadata.json` into the generated output so downstream workflows can aggregate those files into a shared root `manifest.json`.
