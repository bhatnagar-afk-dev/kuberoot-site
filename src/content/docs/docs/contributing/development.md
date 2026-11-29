---
title: Development setup
description: Build KubeRoot from source, run it with hot reload, and run the checks CI runs.
sidebar:
  order: 1
---

Thanks for your interest in KubeRoot! This page gets you from a fresh clone to a running
development build. Read the
[contributing guide](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/CONTRIBUTING.md)
and the [Code of Conduct](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/CODE_OF_CONDUCT.md)
before you start.

## Prerequisites

- **Go 1.26+**
- **Node.js 20+**
- **Wails v3 CLI:**

  ```sh
  go install github.com/wailsapp/wails/v3/cmd/wails3@v3.0.0
  wails3 doctor   # verifies platform dependencies
  ```

  On Linux, install `libgtk-4-dev` and `libwebkitgtk-6.0-dev` (or your distribution's
  equivalent) first.

## Common tasks

```sh
wails3 dev                         # run with hot reload
wails3 build                       # production build into ./bin
go test -race ./...                # Go tests
cd frontend && npm run check       # Svelte/TypeScript type-check
wails3 generate bindings -ts -i    # regenerate the Go<->UI contract after changing app/
```

## Before you open a pull request

1. Fork the repository and create a short-lived branch from `main`.
2. Make your change with tests. Packages under `internal/` should be test-first where
   practical.
3. Run the same checks CI runs:

   ```sh
   go vet ./... && go test -race ./...
   golangci-lint run
   cd frontend && npm run check
   ```

4. If you changed anything in `app/`, regenerate the bindings with
   `wails3 generate bindings -ts -i` and commit the result. CI fails if they're out of date.
5. Open the pull request. CI must pass and one maintainer must approve.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/), which are used to
generate changelogs and version bumps:

```
feat(resources): add CRD discovery to navigation tree
fix(logs): handle container restarts while following
docs: clarify kubeconfig search order
```

Common types are `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `ci` and `chore`.

## Sign off your commits

Every commit must be signed off under the
[Developer Certificate of Origin](https://developercertificate.org/), certifying you have the
right to submit the work under the project's license:

```sh
git commit -s -m "feat: ..."
```

This adds a `Signed-off-by: Your Name <you@example.com>` line to the commit.

## Code style

- Go code is formatted with `gofmt`/`goimports` and checked by `golangci-lint`.
- Keep `app/` services thin: validate input and delegate to `internal/`.
- Never block the UI thread. Long-running work runs in goroutines and reports back through
  events.
- The frontend uses strict TypeScript, checked by `svelte-check`.

## Which changes need a proposal

| Change size | What to do |
|-------------|------------|
| Bug fix or small improvement | Open an issue, or go straight to a PR for trivial fixes |
| New feature | Open an issue with acceptance criteria and wait for a maintainer to triage it |
| Significant feature or cross-cutting change | Write a [design proposal](/docs/contributing/proposals-and-adrs/) and get it merged first |
| Architectural decision | Record it as an [ADR](/docs/contributing/proposals-and-adrs/#architecture-decision-records) |

A change is significant if it adds a new subsystem, changes the Go↔UI contract in a
non-additive way, adds a notable dependency, or affects security or performance.
