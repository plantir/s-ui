<script lang="ts">
	import clsx from 'clsx';
	import './text-rotate.css';
	import { textRotate } from './theme.js';
	import type { TextRotateProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		items,
		item,
		duration = 10,
		class: className,
		classes,
		style,
		...restProps
	}: TextRotateProps = $props();

	const theme = $derived(getTheme('textRotate'));
	const styles = $derived(textRotate());
	const words = $derived(items.slice(0, 6));
	const rotateStyle = $derived(
		[`--duration: ${duration}s`, `--items: ${words.length}`, style].filter(Boolean).join('; ') ||
			undefined
	);
</script>

<span
	{...restProps}
	data-count={words.length}
	style={rotateStyle}
	class={styles.base({ class: clsx(theme?.base, className) })}
>
	<span class={styles.track({ class: clsx(theme?.track, classes?.track) })}>
		{#each words as word, index (word + index)}
			{#if item}
				{@render item(word, index)}
			{:else}
				<span class={styles.item({ class: clsx(theme?.item, classes?.item) })}>{word}</span>
			{/if}
		{/each}
	</span>
</span>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[TextRotateProps]
## Props
@prop items
@prop item
@prop duration = 10
@prop class: className
@prop classes
@prop style
@prop ...restProps
-->
