<script lang="ts">
	import clsx from 'clsx';
	import { menuDetails } from './theme.js';
	import type { MenuDetailsProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		label,
		open = $bindable(false),
		dropdown = false,
		backLabel = 'Back',
		class: className,
		classes,
		...restProps
	}: MenuDetailsProps = $props();

	const theme = $derived(getTheme('menuDetails'));
	const styles = $derived(menuDetails({ open }));

	const toggle = () => {
		open = !open;
	};

	const handleToggle = (event: Event) => {
		const details = event.currentTarget as HTMLDetailsElement;
		open = details.open;
	};
</script>

<li {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	{#if dropdown}
		<span
			role="button"
			tabindex="0"
			aria-expanded={open}
			onclick={toggle}
			onkeydown={(event) => {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault();
					toggle();
				}
			}}
			class={styles.toggle({ class: clsx(theme?.toggle, classes?.toggle) })}
		>
			{label}
		</span>
		<ul class={styles.list({ class: clsx(theme?.list, classes?.list) })}>
			{@render children?.()}
		</ul>
	{:else}
		<details {open} ontoggle={handleToggle}>
			<summary
				data-back={backLabel}
				class={styles.summary({ class: clsx(theme?.summary, classes?.summary) })}
			>
				{label}
			</summary>
			<ul class={styles.list({ class: clsx(theme?.list, classes?.list) })}>
				{@render children?.()}
			</ul>
		</details>
	{/if}
</li>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[MenuDetailsProps]
## Props
@prop children
@prop label
@prop open = $bindable(false)
@prop dropdown = false
@prop backLabel = "Back"
@prop class: className
@prop classes
@prop ...restProps
-->
