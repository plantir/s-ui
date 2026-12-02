<script lang="ts">
	import clsx from 'clsx';
	import { menuItem } from './theme.js';
	import type { MenuItemProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';
	import { getMenuContext } from '$lib/context';

	let {
		children,
		href,
		active = false,
		disabled = false,
		size,
		class: className,
		classes,
		onclick,
		...restProps
	}: MenuItemProps = $props();

	const theme = $derived(getTheme('menuItem'));
	const ctx = getMenuContext();
	const styles = $derived(menuItem({ active, disabled, size: size ?? ctx?.size ?? 'md' }));
	const controlCls = $derived(
		styles.control({ class: clsx(theme?.control, classes?.control, className) })
	);
	const isSeparator = $derived(!children && !href);
</script>

<li
	class={isSeparator
		? styles.separator({ class: clsx(theme?.separator) })
		: styles.base({ class: clsx(theme?.base) })}
	role={isSeparator ? 'separator' : undefined}
>
	{#if children || href}
		{#if href && !disabled}
			<!-- eslint-disable svelte/no-navigation-without-resolve -- href is a user-supplied prop -->
			<a
				{...restProps}
				{href}
				{onclick}
				role="menuitem"
				aria-current={active ? 'page' : undefined}
				class={controlCls}
			>
				{@render children?.()}
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		{:else}
			<button
				{...restProps}
				type="button"
				{onclick}
				role="menuitem"
				{disabled}
				aria-current={active ? 'true' : undefined}
				class={controlCls}
			>
				{@render children?.()}
			</button>
		{/if}
	{/if}
</li>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[MenuItemProps]
## Props
@prop children
@prop href
@prop active = false
@prop disabled = false
@prop class: className
@prop classes
@prop ...restProps
-->
