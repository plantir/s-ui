---
layout: componentLayout
title: Svelte Countdown
breadcrumb_title: Svelte Countdown
component_title: Countdown
dir: Components
description: The countdown component animates number changes between 0 and 999 with a scrolling digit transition
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Countdown gives you a transition effect when you change a number between 0 and 999. Update `value` (or use `bind:value`) and the digits scroll into place.

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Countdown, CountdownDigit } from '$lib/index';
</script>
```

## Countdown

```svelte example
{#include Default.svelte}
```

## Large text with 2 digits

Use `digits={2}` (or `3`) to keep a fixed digit width.

```svelte example
{#include Digits.svelte}
```

## Clock countdown

Compose multiple `CountdownDigit` children inside `Countdown` for hours, minutes, and seconds.

```svelte example
{#include Clock.svelte}
```

## Clock countdown with colons

```svelte example
{#include ClockColons.svelte}
```

## Large text with labels

```svelte example
{#include Labels.svelte}
```

## Large text with labels under

```svelte example
{#include LabelsUnder.svelte}
```

## In boxes

```svelte example
{#include Boxes.svelte}
```

## Props

### Countdown

| Prop       | Type                          | Default |
| ---------- | ----------------------------- | ------- |
| `value`    | `number` (bindable, 0–999)    | `0`     |
| `digits`   | `2 \| 3`                      | —       |
| `label`    | `string`                      | value   |
| `children` | `Snippet` (clock composition) | —       |
| `classes`  | `{ digit }`                   | —       |

### CountdownDigit

| Prop     | Type                       | Default |
| -------- | -------------------------- | ------- |
| `value`  | `number` (bindable, 0–999) | `0`     |
| `digits` | `2 \| 3`                   | —       |
| `label`  | `string`                   | value   |

## References

- [daisyUI Countdown](https://daisyui.com/components/countdown/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
