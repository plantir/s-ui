<script lang="ts">
	import clsx from 'clsx';
	import './countdown.css';
	import { countdown } from './theme.js';
	import CountdownDigit from './CountdownDigit.svelte';
	import type { CountdownProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		value = $bindable(0),
		digits,
		label,
		class: className,
		classes,
		...restProps
	}: CountdownProps = $props();

	const theme = $derived(getTheme('countdown'));
	const styles = $derived(countdown());
</script>

<span {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	{#if children}
		{@render children()}
	{:else}
		<CountdownDigit bind:value {digits} {label} class={clsx(theme?.digit, classes?.digit)} />
	{/if}
</span>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[CountdownProps]
## Props
@prop children
@prop value = $bindable(0)
@prop digits
@prop label
@prop class: className
@prop classes
@prop ...restProps
-->
