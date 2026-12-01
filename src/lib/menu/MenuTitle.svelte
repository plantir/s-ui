<script lang="ts">
	import clsx from 'clsx';
	import { menuTitle } from './theme.js';
	import type { MenuTitleProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, class: className, ...restProps }: MenuTitleProps = $props();

	const theme = $derived(getTheme('menuTitle'));
</script>

<li {...restProps} role="presentation" class={menuTitle({ class: clsx(theme, className) })}>
	{@render children?.()}
</li>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[MenuTitleProps]
## Props
@prop children
@prop class: className
@prop ...restProps
-->
