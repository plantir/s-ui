---
layout: componentLayout
title: Svelte Filter
breadcrumb_title: Svelte Filter
component_title: Filter
dir: Components
description: Filter is a group of radio or checkbox chips. Choosing one option hides the others and shows a reset control
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Filter presents options as chips. In single-select mode, choosing one option hides the rest and reveals a reset control. Use checkboxes when more than one option can stay selected.

| Component    | Description                                      |
| ------------ | ------------------------------------------------ |
| `Filter`     | Group container. Manages value, reset, and name  |
| `FilterItem` | One chip. Radio by default, checkbox if multiple |

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Filter, FilterItem } from '$lib/index';
</script>
```

## Filter using a form reset button

```svelte example
{#include Default.svelte}
```

## Filter without a form

Use `reset="radio"` when a native form is not available. The reset chip is a radio with an "All" label.

```svelte example
{#include WithoutForm.svelte}
```

## Multiple choices

Set `multiple` to keep several chips selected. Unselected options stay visible.

```svelte example
{#include Checkboxes.svelte}
```

## Custom items

Compose `FilterItem` children instead of the `items` array.

```svelte example
{#include Custom.svelte}
```

## Props

### Filter

| Prop         | Type                         | Default    |
| ------------ | ---------------------------- | ---------- |
| `value`      | `string \| string[] \| null` | `null`     |
| `name`       | `string`                     | `'filter'` |
| `multiple`   | `boolean`                    | `false`    |
| `reset`      | `boolean \| 'radio'`         | `true`     |
| `resetLabel` | `string`                     | `'×'`      |
| `label`      | `string`                     | `'Filter'` |
| `items`      | `{ value, label }[]`         | —          |

### FilterItem

| Prop       | Type      | Default |
| ---------- | --------- | ------- |
| `value`    | `string`  | —       |
| `label`    | `string`  | value   |
| `disabled` | `boolean` | —       |

## References

- [daisyUI Filter](https://daisyui.com/components/filter/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
