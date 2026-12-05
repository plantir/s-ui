<script lang="ts">
	import { Mask } from '$lib/index';

	const src = 'https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp';
	const shapes = [
		'squircle',
		'heart',
		'hexagon',
		'hexagon-2',
		'decagon',
		'pentagon',
		'diamond',
		'circle',
		'star',
		'star-2',
		'triangle',
		'triangle-2',
		'triangle-3',
		'triangle-4'
	] as const;
</script>

<div class="flex flex-wrap items-center gap-4">
	{#each shapes as shape (shape)}
		<Mask {shape} {src} alt="{shape} mask" class="h-24 w-24" />
	{/each}
</div>
