---
layout: componentLayout
title: Svelte Menu
breadcrumb_title: Svelte Menu
component_title: Menu
dir: Components
description: Menu is a vertical or horizontal list of links, with titles, collapsible submenus, sizes, and a paged layout
---

<script lang="ts">
  import { GitHubCompoLinks, LlmLink } from '../../utils'
</script>

Menu is a compact navigation list, separate from Sidebar, Dropdown, and Listgroup. Use it for in-page vertical or horizontal menus.

| Component     | Description                                     |
| ------------- | ----------------------------------------------- |
| `Menu`        | `ul` container. Size, direction, and paged mode |
| `MenuItem`    | Link or button. Active and disabled states      |
| `MenuTitle`   | Non-interactive section title                   |
| `MenuDetails` | Collapsible submenu using native `details`      |

## Setup

```svelte example hideOutput
<script lang="ts">
	import { Menu, MenuItem, MenuTitle, MenuDetails } from '$lib/index';
</script>
```

## Menu

```svelte example
{#include Default.svelte}
```

## Responsive

Vertical on small screens, horizontal from `lg`.

```svelte example
{#include Responsive.svelte}
```

## Icon only

```svelte example
{#include IconOnly.svelte}
```

## Horizontal

```svelte example
{#include Horizontal.svelte}
```

## Sizes

```svelte example
{#include Sizes.svelte}
```

## Disabled items

```svelte example
{#include Disabled.svelte}
```

## Icons

```svelte example
{#include Icons.svelte}
```

## Title

```svelte example
{#include Title.svelte}
```

## Collapsible submenu

```svelte example
{#include Collapsible.svelte}
```

## Active item

```svelte example
{#include Active.svelte}
```

## Paged menu

Opens one level at a time and turns the open summary into a back control.

```svelte example
{#include Paged.svelte}
```

## Props

### Menu

| Prop        | Type                                         | Default      |
| ----------- | -------------------------------------------- | ------------ |
| `size`      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`       | `'md'`       |
| `direction` | `'vertical' \| 'horizontal' \| 'responsive'` | `'vertical'` |
| `paged`     | `boolean`                                    | `false`      |
| `label`     | `string`                                     | `'Menu'`     |

### MenuItem

| Prop       | Type      | Default |
| ---------- | --------- | ------- |
| `href`     | `string`  | —       |
| `active`   | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

### MenuDetails

| Prop        | Type      | Default  |
| ----------- | --------- | -------- |
| `label`     | `string`  | —        |
| `open`      | `boolean` | `false`  |
| `dropdown`  | `boolean` | `false`  |
| `backLabel` | `string`  | `'Back'` |

Mega menu layouts belong on the existing MegaMenu component and are not duplicated here.

## References

- [daisyUI Menu](https://daisyui.com/components/menu/)

## GitHub Links

<GitHubCompoLinks />

## LLM Link

<LlmLink />
