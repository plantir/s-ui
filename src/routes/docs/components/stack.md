---
layout: componentLayout
title: Svelte Stack
breadcrumb_title: Svelte Stack
component_title: Stack
dir: Components
description: Stack visually places child elements on top of each other with top, bottom, start, and end alignment
---

Stack layers children so they overlap. Set width and height on the stack so every child shares the same size.

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Stack } from '$lib/index';
</script>
```

## Three items

```svelte example
{#include Default.svelte}
```

## Stacked images

```svelte example
{#include Images.svelte}
```

## Alignment

Default alignment is bottom. Use `align="top"`, `start`, or `end`.

```svelte example
{#include Cards.svelte}
```

## Notification stack

```svelte example
{#include Notification.svelte}
```

## Props

| Prop    | Type                                    | Default    |
| ------- | --------------------------------------- | ---------- |
| `align` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'bottom'` |
