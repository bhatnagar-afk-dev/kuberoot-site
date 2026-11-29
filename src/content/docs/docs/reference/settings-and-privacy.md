---
title: Settings and privacy
description: Where KubeRoot stores its settings, what it stores, and how it handles your credentials.
sidebar:
  order: 3
---

## Settings file

KubeRoot keeps its settings in a single JSON file:

| Platform | Location |
|----------|----------|
| macOS | `~/Library/Application Support/KubeRoot/settings.json` |
| Windows | `%AppData%\KubeRoot\settings.json` |
| Linux | `~/.config/KubeRoot/settings.json` |

It contains:

- the kubeconfig files and folders you added,
- the default sources you hid,
- the context you last selected,
- the namespaces you chose for each context.

It never contains credentials. The file is written atomically and is readable only by your
user account. To reset KubeRoot, quit the app and delete the file.

## How credentials are handled

- **Kubeconfig files are only read, never written.**
- **Credentials stay in the Go core.** The UI only receives display information such as context
  names, server addresses and connection status, never tokens, keys or certificates.
- **Error details are redacted.** Bearer tokens, `token:` values, private key blocks and
  passwords in URLs are removed before an error is shown or logged.
- **Secret values are hidden** in the YAML view until you choose **Reveal values**.
- **No third parties.** KubeRoot never sends kubeconfigs, credentials or cluster data to any
  third-party service. Credentials are used only to talk to the clusters you connect to.

To report a security problem, use
[GitHub's private vulnerability reporting](https://github.com/bhatnagar-afk-dev/kuberoot/security/advisories/new)
rather than a public issue.
