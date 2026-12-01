<script lang="ts">
	import clsx from 'clsx';
	import './stack.css';
	import { stack } from './theme.js';
	import type { StackProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, align = 'bottom', class: className, ...restProps }: StackProps = $props();

	const theme = $derived(getTheme('stack'));
</script>

<div {...restProps} class={stack({ align, class: clsx(theme, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[StackProps]
## Props
@prop children
@prop align = "bottom"
@prop class: className
@prop ...restProps
-->
