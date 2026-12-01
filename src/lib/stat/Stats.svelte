<script lang="ts">
	import clsx from 'clsx';
	import './stat.css';
	import { stats } from './theme.js';
	import type { StatsProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, direction = 'horizontal', class: className, ...restProps }: StatsProps = $props();

	const theme = $derived(getTheme('stats'));
</script>

<div {...restProps} class={stats({ direction, class: clsx(theme, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[StatsProps]
## Props
@prop children
@prop direction = "horizontal"
@prop class: className
@prop ...restProps
-->
