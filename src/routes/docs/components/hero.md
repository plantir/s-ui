---
layout: componentLayout
title: Svelte Hero
breadcrumb_title: Svelte Hero
component_title: Hero
dir: Components
description: Hero is a large banner for a title, description, figure, overlay image, or login form
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Hero is a full-width banner with optional overlay and content alignment.

| Component     | Description                       |
| ------------- | --------------------------------- |
| `Hero`        | Grid container. Optional overlay  |
| `HeroContent` | Flex content. Align and direction |
| `HeroOverlay` | Dims a background image           |

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Hero, HeroContent, HeroOverlay } from '$lib/index';
</script>
```

## Centered hero

```svelte example
{#include Centered.svelte}
```

## Hero with figure

```svelte example
{#include WithFigure.svelte}
```

## Hero with figure in reverse order

```svelte example
{#include Reverse.svelte}
```

## Hero with overlay image

Pass `background` and `overlay` on `Hero`.

```svelte example
{#include Overlay.svelte}
```

## Hero with a login form

```svelte example
{#include Login.svelte}
```

## Props

### Hero

| Prop         | Type      | Default |
| ------------ | --------- | ------- |
| `overlay`    | `boolean` | `false` |
| `background` | `string`  | —       |

### HeroContent

| Prop        | Type                              | Default    |
| ----------- | --------------------------------- | ---------- |
| `align`     | `'start' \| 'center' \| 'end'`    | `'center'` |
| `direction` | `'col' \| 'row' \| 'reverse-row'` | `'col'`    |

## References

- [daisyUI Hero](https://daisyui.com/components/hero/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
