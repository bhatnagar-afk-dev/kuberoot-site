---
title: Releasing
description: How maintainers cut a KubeRoot release.
sidebar:
  order: 4
---

Releases are built and published by CI from a version tag.

1. Push a semantic-version tag:

   ```sh
   git tag v0.1.0
   git push origin v0.1.0
   ```

2. CI stamps the version into the build assets, builds the installers for every platform, and
   publishes a GitHub Release with the installers and a `checksums.txt` file.

Tags that contain a `-`, such as `v0.1.0-rc.1`, are published as prereleases.

## Testing packaging without releasing

Run the **CI** workflow manually from the repository's **Actions** tab, then download the
`kuberoot-release-*` artifacts from the run.

## Release assets

| Platform | File |
|----------|------|
| macOS (universal) | `kuberoot-macos-universal.dmg` |
| Windows (x64) | `kuberoot-windows-amd64.exe` |
| Linux (x64) | `kuberoot-linux-amd64.AppImage`, `.deb`, `.rpm` |

Builds are not code-signed yet. Signed installers for all platforms are part of milestone M5.
