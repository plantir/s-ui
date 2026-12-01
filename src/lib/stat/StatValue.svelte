<script lang="ts">
	import clsx from 'clsx';
	import { statValue } from './theme.js';
	import type { StatValueProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, color = 'gray', class: className, ...restProps }: StatValueProps = $props();

	const theme = $derived(getTheme('statValue'));
</script>

<div {...restProps} class={statValue({ color, class: clsx(theme, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[StatValueProps]
## Props
@prop children
@prop color = "gray"
@prop class: className
@prop ...restProps
-->
