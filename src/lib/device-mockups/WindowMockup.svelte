<script lang="ts">
	import clsx from 'clsx';
	import './mockup.css';
	import { windowMockup } from './theme.js';
	import type { WindowMockupProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { children, class: className, classes, ...restProps }: WindowMockupProps = $props();

	const theme = $derived(getTheme('windowMockup'));
	const styles = $derived(windowMockup());
</script>

<div {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	<div class={styles.content({ class: clsx(theme?.content, classes?.content) })}>
		{@render children?.()}
	</div>
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[WindowMockupProps]
## Props
@prop children
@prop class: className
@prop classes
@prop ...restProps
-->
