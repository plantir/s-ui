<script lang="ts">
	import clsx from 'clsx';
	import { stat } from './theme.js';
	import type { StatPartProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, class: className, ...restProps }: StatPartProps = $props();

	const theme = $derived(getTheme('stat'));
	const styles = $derived(stat());
</script>

<div {...restProps} class={styles.actions({ class: clsx(theme?.actions, className) })}>
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[StatPartProps]
## Props
@prop children
@prop class: className
@prop ...restProps
-->
