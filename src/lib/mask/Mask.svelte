<script lang="ts">
	import clsx from 'clsx';
	import './mask.css';
	import { mask } from './theme.js';
	import type { MaskProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		shape = 'squircle',
		half,
		src,
		alt = '',
		class: className,
		...restProps
	}: MaskProps = $props();

	const theme = $derived(getTheme('mask'));
	const maskCls = $derived(mask({ shape, half, class: clsx(theme, className) }));
</script>

{#if src}
	<img {...restProps} {src} {alt} class={maskCls} />
{:else}
	<div {...restProps} class={maskCls}>
		{@render children?.()}
	</div>
{/if}

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[MaskProps]
## Props
@prop children
@prop shape = "squircle"
@prop half
@prop src
@prop alt = ""
@prop class: className
@prop ...restProps
-->
