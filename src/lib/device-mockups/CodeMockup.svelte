<script lang="ts">
	import clsx from 'clsx';
	import './mockup.css';
	import { codeMockup } from './theme.js';
	import CodeMockupLine from './CodeMockupLine.svelte';
	import type { CodeMockupProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		lines,
		color = 'default',
		class: className,
		classes,
		...restProps
	}: CodeMockupProps = $props();

	const theme = $derived(getTheme('codeMockup'));
	const styles = $derived(codeMockup({ color }));
</script>

<div {...restProps} class={styles.base({ class: clsx(theme?.base, className) })}>
	{#if lines?.length}
		{#each lines as line, index (index)}
			<CodeMockupLine prefix={line.prefix} tone={line.tone} class={clsx(classes?.line)}>
				{line.text}
			</CodeMockupLine>
		{/each}
	{/if}
	{@render children?.()}
</div>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[CodeMockupProps]
## Props
@prop children
@prop lines
@prop color = "default"
@prop class: className
@prop classes
@prop ...restProps
-->
