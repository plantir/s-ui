<script lang="ts">
	import clsx from 'clsx';
	import { hero } from './theme.js';
	import type { HeroOverlayProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let { class: className, ...restProps }: HeroOverlayProps = $props();

	const theme = $derived(getTheme('hero'));
	const styles = $derived(hero());
</script>

<div
	{...restProps}
	aria-hidden="true"
	class={styles.overlay({ class: clsx(theme?.overlay, className) })}
></div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[HeroOverlayProps]
## Props
@prop class: className
@prop ...restProps
-->
