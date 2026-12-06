<script lang="ts">
	import clsx from 'clsx';
	import { menu } from './theme.js';
	import type { MenuListProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';
	import { setMenuContext } from '$lib/context';

	let {
		children,
		size = 'md',
		direction = 'vertical',
		paged = false,
		label = 'Menu',
		class: className,
		...restProps
	}: MenuListProps = $props();

	const theme = $derived(getTheme('menu'));

	setMenuContext({
		get size() {
			return size;
		},
		get direction() {
			return direction;
		},
		get paged() {
			return paged;
		}
	});
</script>

<ul
	{...restProps}
	role="menu"
	aria-label={label}
	class={menu({ size, direction, paged, class: clsx(theme, className) })}
>
	{@render children?.()}
</ul>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[MenuListProps]
## Props
@prop children
@prop size = "md"
@prop direction = "vertical"
@prop paged = false
@prop label = "Menu"
@prop class: className
@prop ...restProps
-->
