---
title: Kubeconfig discovery
description: Every location KubeRoot scans for kubeconfig files, in priority order, and the rules it applies.
sidebar:
  order: 1
---

KubeRoot looks for kubeconfig files in these locations, in this order. A file found by more
than one source is listed once, under the first source that finds it. Sources that don't exist
on your machine aren't shown.

| Source | Platforms | Notes |
|--------|-----------|-------|
| Each file in `$KUBECONFIG` | All | Read from your login shell. References between the listed files are resolved the way `kubectl` resolves them. |
| `~/.kube/config` | All | Only when `$KUBECONFIG` is not set. Written by kind, minikube, Docker Desktop, Rancher Desktop, and the `aws`, `gcloud` and `az` credential commands. |
| `~/.kube/` folder | All | Top-level files and immediate subfolders, such as `~/.kube/configs/`, `~/.kube/config.d/` or `~/.kube/clusters/`. Skips `cache/`, `http-cache/` and hidden entries. |
| `~/.orbstack/k8s/config.yml` | macOS | OrbStack |
| `/etc/rancher/k3s/k3s.yaml` | Linux | k3s. Often readable only by root; KubeRoot tells you how to fix the permission if so. |
| `/etc/rancher/rke2/rke2.yaml` | Linux | RKE2 |
| `/var/snap/microk8s/current/credentials/client.config` | Linux | MicroK8s |

## Folder scanning rules

These apply to `~/.kube` and to any folder you add yourself:

- The folder's files and the files in its **immediate** subfolders are read. Deeper folders are
  not.
- Hidden files and folders are skipped.
- Files larger than 1 MiB are skipped, and at most 200 files are read per folder.
- Files that aren't valid kubeconfigs, or contain no contexts, are skipped silently.

A file that looks like a kubeconfig but fails to load is shown as an error on its source; other
files keep working.

## Duplicate context names

Each file is loaded on its own, so contexts with the same name in different files stay separate.
KubeRoot identifies a context by its file path plus its name, so your selections and saved
namespaces stay attached to the right context even when you rename or edit other files.
