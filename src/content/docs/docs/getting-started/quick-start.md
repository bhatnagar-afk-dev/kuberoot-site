---
title: Quick start
description: Connect your first cluster and browse its resources.
sidebar:
  order: 2
---

This walkthrough assumes you already have a kubeconfig that works with `kubectl`. If you
don't have a cluster, [kind](https://kind.sigs.k8s.io/) is a quick way to run one locally:
`kind create cluster`.

## 1. Open KubeRoot

The left sidebar lists every context KubeRoot found, grouped by the kubeconfig file it came
from. Nothing is connected yet: KubeRoot never connects on launch, so opening the app can't
trigger a login prompt or a cloud API call.

If a context you expect is missing, see
[where KubeRoot looks for kubeconfigs](/docs/reference/kubeconfig-discovery/) or add the file
with **+ File** or **+ Folder** at the bottom of the sidebar.

## 2. Connect

Click a context. KubeRoot connects to it and the status dot changes:

| Dot | Meaning |
|-----|---------|
| Grey | Disconnected |
| Pulsing | Connecting |
| Green | Connected |
| Amber | Error. A short reason is shown, with **Details** and **Retry**. |

Once connected, the header strip shows the cluster's server, Kubernetes version and the
identity you are authenticated as.

## 3. Browse resources

The navigation lists every resource type the cluster serves, grouped into sections such as
**Workloads**, **Network** and **Config**, plus **Custom Resources** for CRDs.

1. Choose **Workloads → Pods**. The table fills in and then updates live.
2. Use the namespace picker to show one, several, or all namespaces.
3. Type in **Filter** to narrow the rows, and click a column heading to sort.
4. Click a row to open the detail panel with **Describe**, **YAML** and **Events** tabs.
   Press <kbd>Esc</kbd> to close it.

## 4. Switch clusters

Click another context to switch to it. Up to five contexts can stay connected at once, so
switching back is instant. The context you last selected is remembered next time you open
KubeRoot, but it isn't connected until you click it.

## Next steps

- [Connecting to clusters](/docs/guides/connecting-to-clusters/): sources, health checks and
  limits.
- [Browsing resources](/docs/guides/browsing-resources/): tables, namespaces and the detail
  panel.
