<script lang="ts">
	import clsx from 'clsx';
	import { heroContent } from './theme.js';
	import type { HeroContentProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		align = 'center',
		direction = 'col',
		class: className,
		...restProps
	}: HeroContentProps = $props();

	const theme = $derived(getTheme('heroContent'));
</script>

<div {...restProps} class={heroContent({ align, direction, class: clsx(theme, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[HeroContentProps]
## Props
@prop children
@prop align = "center"
@prop direction = "col"
@prop class: className
@prop ...restProps
-->
