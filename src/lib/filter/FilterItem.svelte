<script lang="ts">
	import clsx from 'clsx';
	import { filter } from './theme.js';
	import type { FilterItemProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';
	import { getFilterContext } from '$lib/context';

	let {
		children,
		value,
		label,
		disabled,
		class: className,
		...restProps
	}: FilterItemProps = $props();

	const theme = $derived(getTheme('filter'));
	const styles = $derived(filter());
	const ctx = getFilterContext();

	const selected = $derived(ctx?.isSelected(value) ?? false);
	const ariaLabel = $derived(label ?? String(value));
</script>

<label class={styles.item({ class: clsx(theme?.item, className) })}>
	<input
		{...restProps}
		type={ctx?.multiple ? 'checkbox' : 'radio'}
		class={styles.input()}
		name={ctx?.name}
		{value}
		{disabled}
		checked={selected}
		aria-label={ariaLabel}
		onchange={(event) => ctx?.select(value, event.currentTarget.checked)}
	/>
	{#if children}
		{@render children()}
	{:else}
		{label ?? value}
	{/if}
</label>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[FilterItemProps]
## Props
@prop children
@prop value
@prop label
@prop disabled
@prop class: className
@prop ...restProps
-->
