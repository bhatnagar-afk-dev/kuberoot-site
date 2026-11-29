---
title: Connecting to clusters
description: Kubeconfig sources, connecting and disconnecting, health checks, and how KubeRoot reacts to kubeconfig changes.
sidebar:
  order: 1
---

## Contexts and sources

A **source** is a kubeconfig file, or a folder of them, that KubeRoot reads. The sidebar shows
each source's contexts underneath it. Use **Filter contexts** at the top to find one by name.

KubeRoot loads **every file separately** instead of merging them like `kubectl` does. Two files
that both define a context called `kind-kind` or `default` show up as two separate entries,
each under its own file, so you always know which cluster you're about to open.

### Default sources

KubeRoot scans the usual locations automatically, including `$KUBECONFIG`, `~/.kube/config`,
other files in `~/.kube` and its immediate subfolders, and the default paths of OrbStack, k3s,
RKE2 and MicroK8s. The full list is in
[Kubeconfig discovery](/docs/reference/kubeconfig-discovery/).

### Adding your own

- **+ File** adds a single kubeconfig file.
- **+ Folder** adds a folder. KubeRoot reads its files and the files in its immediate
  subfolders.

Your choices are saved and restored on the next launch.

### Managing sources

Click **Sources** to see every source. Here you can:

- **Remove** a file or folder you added.
- **Hide** a default source you don't want to see, and **Show** it again later. Default sources
  can be hidden but not removed.
- **Add file…** or **Add folder…**.

## Connecting

Click a context to select and connect to it. KubeRoot checks that the API server is reachable
and that your credentials are accepted. If anything fails, it shows a short reason such as
"Credentials were rejected; they may have expired" or "`aws` was not found on PATH". Open
**Details** for the full error, which has tokens and keys removed, then fix the problem and
click **Retry**. See [Troubleshooting](/docs/troubleshooting/) for every error and what to do
about it.

Connected contexts show their server address, Kubernetes version and the identity you are
signed in as. Click **Disconnect** to close the connection.

### Up to five at once

Up to **five contexts** can be connected at the same time, and you view one at a time.
Connecting a sixth shows "At most 5 clusters can be connected at once; disconnect one first".

### Health checks

While a context is connected, KubeRoot checks it every 30 seconds. If several checks in a row
fail, the context is marked as unreachable. KubeRoot keeps retrying in the background, waiting
up to two minutes between attempts, and the context turns green again as soon as the cluster
responds. A slow or unreachable cluster never freezes the app or affects your other
connections.

## When kubeconfig files change

KubeRoot watches its sources. When you run a command that updates a kubeconfig, such as
`aws eks update-kubeconfig`, `gcloud container clusters get-credentials` or
`az aks get-credentials`, new contexts appear within a moment without restarting the app. If
the entry for a connected context changes, KubeRoot reconnects with the new settings.

## What KubeRoot never does

- It never **writes** to your kubeconfig files, including `current-context`. Choosing a
  context in KubeRoot doesn't change what `kubectl` uses.
- It never **connects on launch**. Your last selected context is remembered, but stays
  disconnected until you click it.
- It never starts an interactive login. If an exec plugin needs you to sign in (for example a
  browser SSO prompt), KubeRoot shows the plugin's error so you can run the login command in
  a terminal and then click **Retry**.

## Apps launched from the Dock, Finder or a desktop launcher

On macOS and Linux, apps opened outside a terminal normally don't see your shell's `PATH` or
environment variables, which is why many GUI tools can't find `aws`, `gcloud` or `kubelogin`.
KubeRoot reads your login shell's environment once at startup, so exec plugins run with the
same `PATH`, `KUBECONFIG`, `AWS_PROFILE` and other variables they get in a terminal. This isn't
needed on Windows.
