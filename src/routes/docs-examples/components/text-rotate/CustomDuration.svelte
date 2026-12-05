<script lang="ts">
	import { TextRotate } from '$lib/index';
</script>

<TextRotate class="text-5xl" duration={6} items={['BLAZING', 'FAST ▶︎▶︎']}>
	{#snippet item(text, index)}
		<span class={index === 1 ? 'px-2 font-bold italic' : ''}>{text}</span>
	{/snippet}
</TextRotate>
