---
layout: componentLayout
title: Svelte Swap
breadcrumb_title: Svelte Swap
component_title: Swap
dir: Components
description: Swap toggles the visibility of two elements with an optional rotate or flip effect
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Swap shows one of two snippets. A hidden checkbox controls the state, or pass `active` to set it from a class.

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Swap } from '$lib/index';
</script>
```

## Swap text

```svelte example
{#include Text.svelte}
```

## Swap volume icons

```svelte example
{#include Volume.svelte}
```

## Rotate effect

```svelte example
{#include Rotate.svelte}
```

## Hamburger button

```svelte example
{#include Hamburger.svelte}
```

## Flip effect

```svelte example
{#include Flip.svelte}
```

## Activate with a class

Pass `active` instead of a checkbox when the state is controlled by the parent.

```svelte example
{#include Active.svelte}
```

## Props

| Prop            | Type                           | Default  |
| --------------- | ------------------------------ | -------- |
| `on`            | `Snippet`                      | —        |
| `off`           | `Snippet`                      | —        |
| `indeterminate` | `Snippet`                      | —        |
| `checked`       | `boolean` (bindable)           | `false`  |
| `active`        | `boolean`                      | —        |
| `effect`        | `'none' \| 'rotate' \| 'flip'` | `'none'` |
| `label`         | `string`                       | —        |

## References

- [daisyUI Swap](https://daisyui.com/components/swap/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
