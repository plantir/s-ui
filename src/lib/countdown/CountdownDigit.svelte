<script lang="ts">
	import clsx from 'clsx';
	import { countdown } from './theme.js';
	import type { CountdownDigitProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		value = $bindable(0),
		digits,
		label,
		class: className,
		...restProps
	}: CountdownDigitProps = $props();

	const theme = $derived(getTheme('countdown'));
	const styles = $derived(countdown());

	const clamped = $derived(Math.min(999, Math.max(0, Math.round(Number(value)) || 0)));
	const ariaLabel = $derived(label ?? String(clamped));
</script>

<span
	{...restProps}
	style:--value={clamped}
	style:--digits={digits}
	aria-live="polite"
	aria-label={ariaLabel}
	class={styles.digit({ class: clsx(theme?.digit, className) })}
>
	{clamped}
</span>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[CountdownDigitProps]
## Props
@prop value = $bindable(0)
@prop digits
@prop label
@prop class: className
@prop ...restProps
-->
