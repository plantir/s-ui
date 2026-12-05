<script lang="ts">
	import clsx from 'clsx';
	import { codeMockupLine } from './theme.js';
	import type { CodeMockupLineProps } from '../types.js';
	import { getTheme } from '$lib/theme/themeUtils';

	let {
		children,
		prefix,
		tone = 'default',
		class: className,
		...restProps
	}: CodeMockupLineProps = $props();

	const theme = $derived(getTheme('codeMockupLine'));
</script>

<pre
	{...restProps}
	data-prefix={prefix}
	class={codeMockupLine({ tone, class: clsx(theme, className) })}><code>{@render children?.()}</code
	></pre>

<!--
@component
[Go to docs](https://s-ui.com/)
## Type
[CodeMockupLineProps]
## Props
@prop children
@prop prefix
@prop tone = "default"
@prop class: className
@prop ...restProps
-->
