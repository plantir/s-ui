<script lang="ts">
	import clsx from 'clsx';
	import './mockup.css';
	import { browserMockup } from './theme.js';
	import type { BrowserMockupProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		url = 'https://s-ui.com',
		class: className,
		classes,
		...restProps
	}: BrowserMockupProps = $props();

	const theme = $derived(getTheme('browserMockup'));
	const styles = $derived(browserMockup());
</script>

<div {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	<div class={styles.toolbar({ class: clsx(theme?.toolbar, classes?.toolbar) })}>
		<div class={styles.url({ class: clsx(theme?.url, classes?.url) })}>{url}</div>
	</div>
	<div class={styles.content({ class: clsx(theme?.content, classes?.content) })}>
		{@render children?.()}
	</div>
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[BrowserMockupProps]
## Props
@prop children
@prop url = "https://s-ui.com"
@prop class: className
@prop classes
@prop ...restProps
-->
