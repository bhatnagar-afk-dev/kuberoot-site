---
title: Troubleshooting
description: What each KubeRoot connection error means and how to fix it.
---

When a connection fails, the context turns amber and shows a short message. Open **Details**
for the full error and any output from an exec plugin, with tokens and keys removed. After
fixing the cause, click **Retry**.

A quick first check: run `kubectl --context <name> get ns` in a terminal. If that fails too,
the problem is in the kubeconfig or the cluster, not KubeRoot.

## Connection errors

### "`<plugin>` was not found on PATH"

The context uses an exec credential plugin (such as `aws`, `gke-gcloud-auth-plugin` or
`kubelogin`) that KubeRoot can't find.

- Install the plugin and check that `which <plugin>` finds it in a terminal.
- KubeRoot reads your **login shell's** `PATH` at startup. If you added the plugin's folder to
  `PATH` in a file your login shell doesn't read, move it to one it does (for zsh, `~/.zprofile`
  or `~/.zshrc`), then restart KubeRoot.
- The full error in **Details** lists the `PATH` KubeRoot searched.

### "`<plugin>` failed to provide credentials"

The plugin ran but returned an error, most often because your session has expired or you're
signed in to the wrong account or profile. **Details** shows the plugin's own error. Sign in
again in a terminal, for example `aws sso login`, `gcloud auth login` or `az login`, and click
**Retry**.

### "Credentials were rejected; they may have expired"

The cluster refused your credentials (HTTP 401). Refresh them, for example by re-running your
provider's get-credentials command, or ask your cluster admin for a new token or certificate.

### "Access denied by the cluster"

Your credentials are valid, but the cluster refused the request (HTTP 403). Ask your cluster
admin to check your RBAC permissions.

### "Cluster is unreachable at `<server>`"

KubeRoot couldn't reach the API server address. Check that:

- the cluster is running (for local clusters: kind, minikube, Docker Desktop, OrbStack),
- you're on the right network or VPN,
- the server address in the kubeconfig is still correct,
- any proxy you need is set via `proxy-url` or `HTTPS_PROXY`.

### "Timed out connecting to `<server>`"

The server didn't answer in time. This usually means a firewall, VPN or private endpoint is
blocking the connection. The same checks as for an unreachable cluster apply.

### "The cluster's TLS certificate could not be verified"

The server's certificate doesn't match the certificate authority in your kubeconfig, or the
server name doesn't match. This often happens after a cluster is recreated. Fetch a fresh
kubeconfig for the cluster.

### "This context no longer exists in its kubeconfig"

The kubeconfig file changed and no longer defines this context. Select another context; the
sidebar already reflects the file's new contents.

### "At most 5 clusters can be connected at once; disconnect one first"

Up to five contexts can be connected at the same time. Disconnect one you aren't using and
connect again.

### Legacy `gcp` or `azure` auth provider

Older kubeconfigs use auth providers that Kubernetes removed in 1.26. Neither KubeRoot nor
current `kubectl` can use them. See
[Migrating legacy auth providers](/docs/reference/authentication/#migrating-legacy-auth-providers).

## Other problems

### A context I expect is missing

- Check that the file is in one of the
  [scanned locations](/docs/reference/kubeconfig-discovery/), or add it with **+ File** or
  **+ Folder**.
- Files in folders more than one level deep aren't scanned. Add that folder directly.
- Files larger than 1 MiB, hidden files, and files with no contexts are skipped.
- Check that you haven't hidden its source under **Sources**.

### The k3s kubeconfig can't be read

`/etc/rancher/k3s/k3s.yaml` is often readable only by root. Copy it to your home folder and
make it yours:

```sh
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/k3s.yaml
sudo chown "$USER" ~/.kube/k3s.yaml
```

KubeRoot picks up the new file automatically.

### A table shows a permission warning for some namespaces

You can't list that resource in those namespaces. The table still shows the rows from the
namespaces you can read. Choose fewer namespaces, or ask your cluster admin for access.

### A new CRD doesn't appear in the navigation

Click **↻** next to **Resources** to reload the resource types.

## Still stuck?

[Open an issue](https://github.com/bhatnagar-afk-dev/kuberoot/issues/new/choose) and include
your platform, KubeRoot version, the error message and the **Details** text. Check that the
details don't contain anything private before posting.
