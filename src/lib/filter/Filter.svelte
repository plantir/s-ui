<script lang="ts">
	import clsx from 'clsx';
	import './filter.css';
	import { filter } from './theme.js';
	import FilterItem from './FilterItem.svelte';
	import type { FilterProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';
	import { setFilterContext } from '$lib/context';

	let {
		children,
		items,
		value = $bindable(null),
		name = 'filter',
		multiple = false,
		reset = true,
		resetLabel = '×',
		label = 'Filter',
		class: className,
		classes,
		onreset,
		...restProps
	}: FilterProps = $props();

	const theme = $derived(getTheme('filter'));
	const styles = $derived(filter());

	const isSelected = (itemValue: string) => {
		if (multiple) {
			return Array.isArray(value) && value.includes(itemValue);
		}
		return value === itemValue;
	};

	const select = (itemValue: string, checked: boolean) => {
		if (multiple) {
			const current = Array.isArray(value) ? value : [];
			value = checked
				? current.includes(itemValue)
					? current
					: [...current, itemValue]
				: current.filter((entry) => entry !== itemValue);
			return;
		}
		value = checked ? itemValue : null;
	};

	const clear = () => {
		value = multiple ? [] : null;
	};

	setFilterContext({
		get name() {
			return name;
		},
		get multiple() {
			return multiple;
		},
		get isSelected() {
			return isSelected;
		},
		get select() {
			return select;
		}
	});

	const tag = $derived(reset === true ? 'form' : 'div');
	const showResetRadio = $derived(reset === 'radio');
	const showResetButton = $derived(reset === true);

	const handleReset: FilterProps['onreset'] = (event) => {
		onreset?.(event);
		clear();
	};
</script>

<svelte:element
	this={tag}
	{...restProps}
	role={multiple ? 'group' : 'radiogroup'}
	aria-label={label}
	onreset={showResetButton ? handleReset : undefined}
	class={styles.base({ class: clsx(theme?.base, className) })}
>
	{#if showResetButton}
		<button
			type="reset"
			class={styles.reset({ class: clsx(theme?.reset, classes?.reset) })}
			aria-label="Reset filter"
		>
			{resetLabel}
		</button>
	{/if}
	{#if showResetRadio}
		<label class={styles.reset({ class: clsx(theme?.reset, classes?.reset) })}>
			<input
				type="radio"
				class={clsx(styles.input(), 'sui-filter-reset-input')}
				{name}
				value=""
				checked={value === null || value === ''}
				onchange={() => clear()}
			/>
			<span>{resetLabel === '×' ? 'All' : resetLabel}</span>
		</label>
	{/if}
	{#if items?.length}
		{#each items as item (item.value)}
			<FilterItem value={item.value} label={item.label} disabled={item.disabled}>
				{item.label}
			</FilterItem>
		{/each}
	{/if}
	{@render children?.()}
</svelte:element>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[FilterProps]
## Props
@prop children
@prop items
@prop value = $bindable(null)
@prop name = "filter"
@prop multiple = false
@prop reset = true
@prop resetLabel = "×"
@prop label = "Filter"
@prop class: className
@prop classes
@prop ...restProps
-->
