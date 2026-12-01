---
layout: componentLayout
title: Svelte Text Rotate
breadcrumb_title: Svelte Text Rotate
component_title: Text Rotate
dir: Components
description: Text Rotate shows up to six lines of text, one at a time, in an infinite loop that pauses on hover
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Text Rotate cycles through up to six strings. The default duration is 10 seconds. Animation pauses on hover. `prefers-reduced-motion` switches the motion to stepped frames.

## Setup

```svelte example hideOutput
<script lang="ts">
	import { TextRotate } from '$lib/index';
</script>
```

## Text Rotate

```svelte example
{#include Default.svelte}
```

## Rotating six words

```svelte example
{#include SixWords.svelte}
```

## Rotating words in a sentence

```svelte example
{#include Sentence.svelte}
```

## Custom duration

`duration={6}` sets a 6 second loop.

```svelte example
{#include CustomDuration.svelte}
```

## Custom line height

```svelte example
{#include LineHeight.svelte}
```

## Props

| Prop       | Type                        | Default |
| ---------- | --------------------------- | ------- |
| `items`    | `string[]` (max 6)          | —       |
| `item`     | `Snippet<[string, number]>` | —       |
| `duration` | `number` (seconds)          | `10`    |

## References

- [daisyUI Text Rotate](https://daisyui.com/components/text-rotate/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
