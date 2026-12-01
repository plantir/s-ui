---
layout: componentLayout
title: Svelte Stat
breadcrumb_title: Svelte Stat
component_title: Stat
dir: Components
description: Stat displays numbers and related data in a horizontal or vertical block
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Stat is a set of numbered metrics with optional figures and actions.

| Component     | Description      |
| ------------- | ---------------- |
| `Stats`       | Group. Direction |
| `Stat`        | One metric block |
| `StatTitle`   | Label            |
| `StatValue`   | Large number     |
| `StatDesc`    | Supporting text  |
| `StatFigure`  | Icon or image    |
| `StatActions` | Buttons          |

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Stats, Stat, StatTitle, StatValue, StatDesc, StatFigure, StatActions } from '$lib/index';
</script>
```

## Stat

```svelte example
{#include Default.svelte}
```

## Stat with icons

```svelte example
{#include Icons.svelte}
```

## Centered items

```svelte example
{#include Centered.svelte}
```

## Vertical

```svelte example
{#include Vertical.svelte}
```

## Responsive

Vertical on small screens, horizontal from `lg`.

```svelte example
{#include Responsive.svelte}
```

## Actions

```svelte example
{#include Actions.svelte}
```

## Props

### Stats

| Prop        | Type                                         | Default        |
| ----------- | -------------------------------------------- | -------------- |
| `direction` | `'horizontal' \| 'vertical' \| 'responsive'` | `'horizontal'` |

### Stat

| Prop     | Type      | Default |
| -------- | --------- | ------- |
| `center` | `boolean` | `false` |

### StatValue

| Prop    | Type                                                                           | Default  |
| ------- | ------------------------------------------------------------------------------ | -------- |
| `color` | `'gray' \| 'primary' \| 'secondary' \| 'green' \| 'red' \| 'yellow' \| 'blue'` | `'gray'` |

## References

- [daisyUI Stat](https://daisyui.com/components/stat/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
