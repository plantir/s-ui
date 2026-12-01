<script lang="ts">
	import clsx from 'clsx';
	import { stat } from './theme.js';
	import type { StatProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, center = false, class: className, ...restProps }: StatProps = $props();

	const theme = $derived(getTheme('stat'));
	const styles = $derived(stat({ center }));
</script>

<div {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[StatProps]
## Props
@prop children
@prop center = false
@prop class: className
@prop ...restProps
-->
