<script lang="ts">
	import clsx from 'clsx';
	import './swap.css';
	import { swap } from './theme.js';
	import type { SwapProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		on,
		off,
		indeterminate,
		checked = $bindable(false),
		active,
		effect = 'none',
		label,
		class: className,
		classes,
		...restProps
	}: SwapProps = $props();

	const theme = $derived(getTheme('swap'));
	const classMode = $derived(active !== undefined);
	const styles = $derived(swap({ effect, active: classMode ? !!active : false }));
</script>

{#if classMode}
	<span {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
		<span class={styles.on({ class: clsx(theme?.on, classes?.on) })}>
			{@render on()}
		</span>
		<span class={styles.off({ class: clsx(theme?.off, classes?.off) })}>
			{@render off()}
		</span>
	</span>
{:else}
	<label {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
		<input
			type="checkbox"
			class={styles.input({ class: clsx(theme?.input, classes?.input) })}
			bind:checked
			aria-label={label}
		/>
		<span class={styles.on({ class: clsx(theme?.on, classes?.on) })}>
			{@render on()}
		</span>
		<span class={styles.off({ class: clsx(theme?.off, classes?.off) })}>
			{@render off()}
		</span>
		{#if indeterminate}
			<span
				class={styles.indeterminate({ class: clsx(theme?.indeterminate, classes?.indeterminate) })}
			>
				{@render indeterminate()}
			</span>
		{/if}
	</label>
{/if}

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[SwapProps]
## Props
@prop on
@prop off
@prop indeterminate
@prop checked = $bindable(false)
@prop active
@prop effect = "none"
@prop label
@prop class: className
@prop classes
@prop ...restProps
-->
