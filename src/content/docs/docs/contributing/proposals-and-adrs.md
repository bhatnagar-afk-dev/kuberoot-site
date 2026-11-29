---
title: Proposals and ADRs
description: How significant features are designed in the open, and how architectural decisions are recorded.
sidebar:
  order: 3
---

KubeRoot designs significant features before building them, in the spirit of Kubernetes KEPs
but lighter-weight. Architectural decisions are recorded separately as ADRs.

## Design proposals

Proposals live in
[`docs/proposals/`](https://github.com/bhatnagar-afk-dev/kuberoot/tree/main/docs/proposals) in
the main repository.

1. Copy `0000-template.md` to `NNNN-short-title.md`, using the next free number.
2. Open a pull request with the status **Provisional**. Discussion happens on the pull
   request.
3. Once there is agreement, a maintainer merges it as **Implementable**. Proposals stay open
   for at least five days unless they're trivial.
4. Implementation pull requests reference the proposal.
5. When the feature ships, the status changes to **Implemented**.

| # | Title | Status |
|---|-------|--------|
| [0001](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/proposals/0001-cluster-management.md) | Cluster management | Implemented |
| [0002](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/proposals/0002-resource-browsing.md) | Resource browsing | Implemented |
| [0003](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/proposals/0003-logs.md) | Logs | Implementable |

## Architecture Decision Records

An ADR captures one significant decision: its context, the choice made, and its consequences.
ADRs live in
[`docs/adr/`](https://github.com/bhatnagar-afk-dev/kuberoot/tree/main/docs/adr) and can't be
changed once accepted. To change a decision, write a new ADR that supersedes the old one.

Copy `0000-template.md` to `NNNN-short-title.md`, using the next free number.

| ADR | Title | Status |
|-----|-------|--------|
| [0001](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/adr/0001-wails-desktop-shell.md) | Use Wails v3 with a Svelte UI for the desktop shell | Accepted |
| [0002](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/adr/0002-informer-cache-model.md) | Lazy per-cluster informer cache with batched UI events | Accepted |
