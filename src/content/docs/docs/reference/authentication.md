---
title: Providers and authentication
description: Which kubeconfig authentication methods KubeRoot supports and how they work with each cloud and distribution.
sidebar:
  order: 2
---

KubeRoot contains no cloud-specific code. It authenticates through
[client-go](https://github.com/kubernetes/client-go), the same library `kubectl` uses, so any
kubeconfig that works with `kubectl` works in KubeRoot.

| Kubeconfig auth | Examples | How KubeRoot handles it |
|-----------------|----------|-------------------------|
| `exec` credential plugin | `aws eks get-token`, `gke-gcloud-auth-plugin`, `kubelogin` (AKS / Entra ID), `oci ce cluster generate-token`, `doctl`, `kubelogin oidc-login`, Teleport `tsh`, Rancher, OpenShift | Runs the plugin with your login shell's environment, as `kubectl` would in a terminal |
| Client certificate | kind, k3s, minikube, kubeadm, Docker Desktop, Rancher Desktop | Read from the kubeconfig, inline or from file paths |
| Bearer token or token file | Service account tokens, many on-premises setups | Read from the kubeconfig |
| Basic auth | Legacy clusters | Supported; shown as `basic` |
| `auth-provider: oidc` | OIDC setups | Supported |
| Legacy `auth-provider: gcp` or `azure` | Kubeconfigs from before 2023 | Not supported, and no longer supported by `kubectl` either. KubeRoot shows how to migrate. See below. |

## Exec plugins

Contexts that use an exec plugin show the plugin's command, so you can see exactly what will
run when you connect. The plugin must be installed and on your `PATH`.

KubeRoot never runs a plugin interactively. If the plugin needs you to sign in, for example
after `aws sso logout` or when a token has expired, KubeRoot shows the plugin's error message.
Run the plugin's login command in a terminal (such as `aws sso login` or
`gcloud auth login`), then click **Retry**.

## Migrating legacy auth providers

The built-in `gcp` and `azure` auth providers were removed from client-go in Kubernetes 1.26.

- **GKE:** install `gke-gcloud-auth-plugin` and run
  `gcloud container clusters get-credentials` again.
- **AKS:** install [kubelogin](https://azure.github.io/kubelogin/) and run
  `kubelogin convert-kubeconfig`.

## Proxies and custom CAs

`proxy-url` in the kubeconfig, the `HTTPS_PROXY` and `NO_PROXY` environment variables, and
custom certificate authorities in the kubeconfig are all honoured, as they are by `kubectl`.
