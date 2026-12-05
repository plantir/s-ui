<script lang="ts">
	import { Filter } from '$lib/index';

	let value = $state<string | null>(null);
</script>

<Filter
	bind:value
	name="metaframeworks"
	reset="radio"
	resetLabel="All"
	items={[
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'next', label: 'Next.js' }
	]}
/>
