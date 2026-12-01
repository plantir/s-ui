<script lang="ts">
	import { TextRotate } from '$lib/index';
</script>

<span class="text-2xl text-gray-900 dark:text-white">
	Providing UI for
	<TextRotate items={['Designers', 'Developers', 'Managers']}>
		{#snippet item(text, index)}
			<span
				class={[
					'px-2',
					index === 0 && 'bg-teal-400 text-teal-800',
					index === 1 && 'bg-red-400 text-red-800',
					index === 2 && 'bg-blue-400 text-blue-800'
				]}
			>
				{text}
			</span>
		{/snippet}
	</TextRotate>
</span>
