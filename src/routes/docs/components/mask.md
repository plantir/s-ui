---
layout: componentLayout
title: Svelte Mask
breadcrumb_title: Svelte Mask
component_title: Mask
dir: Components
description: Mask crops an image or child content to common shapes such as squircle, heart, star, and hexagon
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Mask applies a CSS mask so the content is clipped to a shape. Pass `src` to render an image, or nest children.

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Mask } from '$lib/index';
</script>
```

## Shapes

```svelte example
{#include Shapes.svelte}
```

## Half mask

`half={1}` and `half={2}` crop the first or second half. The crop follows writing direction.

```svelte example
{#include Half.svelte}
```

## Props

| Prop    | Type                                                                                                                                                                                        | Default      |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `shape` | `'squircle' \| 'heart' \| 'hexagon' \| 'hexagon-2' \| 'decagon' \| 'pentagon' \| 'diamond' \| 'circle' \| 'star' \| 'star-2' \| 'triangle' \| 'triangle-2' \| 'triangle-3' \| 'triangle-4'` | `'squircle'` |
| `half`  | `1 \| 2`                                                                                                                                                                                    | —            |
| `src`   | `string`                                                                                                                                                                                    | —            |
| `alt`   | `string`                                                                                                                                                                                    | `''`         |

## References

- [daisyUI Mask](https://daisyui.com/components/mask/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
