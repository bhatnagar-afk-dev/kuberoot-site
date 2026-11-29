---
title: Architecture
description: How KubeRoot is put together, from the Wails shell and Go core to the informer cache and the Svelte UI.
sidebar:
  order: 2
---

KubeRoot is a single desktop binary per platform. The core is written in Go and talks to
clusters with [client-go](https://github.com/kubernetes/client-go). The UI is a Svelte 5 +
TypeScript app, built by Vite, embedded in the binary and rendered in the operating system's
webview through [Wails v3](https://wails.io): WKWebView on macOS, WebView2 on Windows and
WebKitGTK on Linux.

```
Svelte UI (frontend/)
   │  calls through generated            ▲  Wails events
   │  TypeScript bindings                │  (row batches, status)
   ▼                                     │
app/ services: ClusterService, ResourceService, SystemService
   │
   ▼
internal/: kubeconfig, cluster, resources, settings, ...
   │  client-go
   ▼
Kubernetes API servers
```

## Repository layout

```
app/             Wails-bound services: the Go<->UI contract (kept thin)
internal/        Core logic: kubeconfig, cluster, resources, settings, ...
frontend/        Svelte + TypeScript UI; frontend/bindings is generated, do not edit
build/           Platform packaging assets (icons, plists, installers)
docs/adr/        Architecture Decision Records
docs/proposals/  Design proposals for significant features
```

## The Go↔UI contract

Services in `app/` (`ClusterService`, `ResourceService`, `SystemService`) are bound to the
frontend. Running `wails3 generate bindings -ts -i` generates TypeScript bindings for them,
which are committed, so the contract between Go and the UI is typed on both sides. Calls go
from the UI to Go; live updates go from Go to the UI as Wails events.

`app/` stays thin: it validates input and delegates to packages in `internal/`. Credentials
never cross this boundary. The UI only receives display information.

## Core packages

| Package | Responsibility |
|---------|----------------|
| `internal/shellenv` | Adopts the login shell's environment at startup, so exec plugins work when the app is launched from the Dock or a desktop launcher |
| `internal/kubeconfig` | Finds, loads and watches kubeconfig sources; builds a client config per context |
| `internal/cluster` | Connection manager: connect, health checks, error classification, up to 5 connections |
| `internal/resources` | Resource browsing: discovery, navigation, informers, views, describe and YAML |
| `internal/redact` | Removes tokens, keys and passwords from error text |
| `internal/settings` | Persists user settings to `settings.json` |

`internal/resources` defines small interfaces (`Catalog`, `Navigator`, `Describer`,
`ObjectReader`, `Sink`) with implementations in subpackages, wired together in `app/`. For
example, `k8s.io/kubectl` is imported only by `internal/resources/describe/kubectl`, so
replacing the describer touches one package.

## Live data: the informer cache

Resource tables follow [ADR 0002](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/adr/0002-informer-cache-model.md):

- **Any resource type, including CRDs,** through the dynamic client and discovery, with no
  generated typed clients.
- **Server-side Table format.** Lists and watches request
  `application/json;as=Table;v=v1;g=meta.k8s.io`, so columns match `kubectl get` for built-ins
  and CRDs alike.
- **Lazy, shared informers.** One informer per (cluster, resource type, namespace), started
  when a view needs it, shared between views, and stopped 60 seconds after its last subscriber
  leaves. At most 30 run per cluster.
- **Batched updates.** Each view sends changes to the UI at most every 100 ms, so a busy
  cluster can't flood the UI. The first batch carries the full row set.
- **Virtualized tables** in the UI keep 5,000+ rows responsive.

Memory use grows with what you're looking at, not with the size of the cluster.

## Why Wails and Svelte

[ADR 0001](https://github.com/bhatnagar-afk-dev/kuberoot/blob/main/docs/adr/0001-wails-desktop-shell.md)
records the decision. In short, web tooling is far ahead of native Go toolkits for dense
tables, code editors and terminals. Wails gives a small native binary using the OS webview
instead of bundling a browser like Electron. Svelte keeps bundles small and makes
high-frequency reactive updates simple.

## Further reading

- [Architecture Decision Records](https://github.com/bhatnagar-afk-dev/kuberoot/tree/main/docs/adr)
- [Design proposals](https://github.com/bhatnagar-afk-dev/kuberoot/tree/main/docs/proposals),
  which go into much more detail on each milestone
