---
title: Browsing resources
description: The resource navigation, live tables, namespace filter and the detail panel.
sidebar:
  order: 2
---

Once a context is connected, the main area shows the resource navigation on the left, a table
in the middle, and the detail panel for the selected object on the right.

## Navigation

The navigation lists every resource type the cluster serves that can be listed and watched:

| Section | Contains |
|---------|----------|
| **Cluster** | Nodes, Namespaces, Events, API services, CRDs, Leases, webhooks |
| **Workloads** | Pods, Deployments, StatefulSets, DaemonSets, ReplicaSets, Jobs, CronJobs |
| **Network** | Services, EndpointSlices, Ingresses, IngressClasses, NetworkPolicies, Gateway API routes (when installed) |
| **Config** | ConfigMaps, Secrets, ResourceQuotas, LimitRanges, HPAs, PodDisruptionBudgets, PriorityClasses, RuntimeClasses |
| **Storage** | PersistentVolumeClaims, PersistentVolumes, StorageClasses, VolumeAttachments, CSIDrivers |
| **Access** | ServiceAccounts, Roles, RoleBindings, ClusterRoles, ClusterRoleBindings |
| **Custom Resources** | Every custom resource type, grouped by API group |
| **Other** | Any other built-in type, so nothing the cluster serves is hidden |

The navigation doesn't update by itself when resource types change, for example when you
install a CRD. KubeRoot checks for changes every few minutes and when you reconnect, and shows
**Resource types changed** at the top of the navigation when it finds one. Click **↻** next
to **Resources** to reload the resource types. The button is always there if you want to reload
sooner.

## Tables

Tables show the same columns as `kubectl get`, including the custom columns CRDs define. The
first time you open a resource type, KubeRoot loads the current list and then keeps the table
updated live as objects change. There's no polling and no refresh button. Large tables with
thousands of rows stay responsive.

- **Filter:** type in the **Filter** box to show only matching rows.
- **Sort:** click a column heading to sort ascending, again for descending, and a third time to
  return to the default order.
- **Age** is computed from each object's creation time and kept up to date.
- The extra columns that `kubectl get -o wide` adds are not shown yet.

### Namespaces

Use the namespace picker to choose **All namespaces** or any combination of namespaces. Your
choice is remembered per context. Cluster-scoped resources, such as Nodes, ignore it.

If you aren't allowed to list namespaces, the picker offers the context's default namespace
and lets you type namespace names yourself.

### Permissions and connection problems

- If you're not allowed to list a resource in some of the selected namespaces, the table shows
  the rows it can read and a warning naming the namespaces it couldn't.
- If the connection drops, tables keep their last rows, dim, and show the connection status.
  They pick up again when KubeRoot reconnects.

## The detail panel

Click a row to open the detail panel. It follows the object as it changes and tells you if the
object is deleted. Press <kbd>Esc</kbd> or click **✕** to close it.

| Tab | Shows |
|-----|-------|
| **Describe** | The same output as `kubectl describe`, refreshed when the object changes |
| **YAML** | The full object, read-only |
| **Events** | Live events for this object, matched the way `kubectl describe` matches them |
| **Pods** | For Deployments, StatefulSets, DaemonSets, ReplicaSets, Jobs and Services: their pods in a live table. Click a pod to open it. |

### YAML options

- `metadata.managedFields` is hidden by default. Tick **Managed fields** to show it.
- For Secrets, every value is replaced with its size, for example `<hidden: 24 bytes>`. Tick
  **Reveal values** to show the real values. The `last-applied-configuration` annotation is
  masked on Secrets too, because it can contain the same data.

### How workload pods are found

A workload's Pods tab shows only the pods it **owns**, never another workload's pods that
happen to share labels. For a Deployment, those are the pods of its ReplicaSets. A Service
owns nothing, so its tab shows the pods its selector matches, like the Service itself does.

## Coming next

Logs for pods, workloads and Services, with follow, search and download, are being built for
milestone M3. Editing and actions such as delete, scale and rollout restart come in M4. See the
[roadmap](/about/#roadmap-to-v01).
