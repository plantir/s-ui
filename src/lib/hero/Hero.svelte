<script lang="ts">
	import clsx from 'clsx';
	import './hero.css';
	import { hero } from './theme.js';
	import HeroOverlay from './HeroOverlay.svelte';
	import type { HeroProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		overlay = false,
		background,
		class: className,
		classes,
		style,
		...restProps
	}: HeroProps = $props();

	const theme = $derived(getTheme('hero'));
	const styles = $derived(hero());

	const heroStyle = $derived(
		[background ? `background-image: url("${background}")` : '', style]
			.filter(Boolean)
			.join('; ') || undefined
	);
</script>

<section
	{...restProps}
	style={heroStyle}
	class={styles.base({ class: clsx(theme?.base, className) })}
>
	{#if overlay}
		<HeroOverlay class={clsx(theme?.overlay, classes?.overlay)} />
	{/if}
	{@render children?.()}
</section>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[HeroProps]
## Props
@prop children
@prop overlay = false
@prop background
@prop class: className
@prop classes
@prop style
@prop ...restProps
-->
