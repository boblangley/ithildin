# Contributing to Ithildin

## Reporting an issue

Open a [GitHub issue](https://github.com/boblangley/ithildin/issues). For a bug, include the command you ran, what you expected, what happened, and your Node.js version.

## Setting up

You need [Node.js](https://nodejs.org) at the version in `.node-version`, its bundled npm (11.10 or later, which applies the release cooldown in `.npmrc`), [Git](https://git-scm.com) and [Task](https://taskfile.dev). Then install the dependencies and the git hooks:

```sh
task setup
```

Dependency install scripts are turned off in `.npmrc`, and a release less than 3 days old is not resolved to.

## Making a change

Branch from `main`, and write commit messages as [Conventional Commits](https://www.conventionalcommits.org). Open a pull request against `main` that says what changed and how you checked it. A maintainer reviews it before it merges.

## Checking a change

This runs what CI runs on a pull request: formatting and lint checks, license checks, the tests and a build.

```sh
task check
```

`task format` fixes formatting, `task test` runs only the tests, and `task audit` checks the locked dependencies for known vulnerabilities.

## Releasing

Set the version in `package.json` and `package-lock.json` with `npm version <version> --no-git-tag-version`, merge that change, then push a tag named exactly as the version, without a `v`. The CD workflow publishes the package to GitHub Packages.
