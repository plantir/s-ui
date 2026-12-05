<script lang="ts">
	import { Filter } from '$lib/index';

	let value = $state<string | null>(null);
</script>

<Filter
	bind:value
	name="frameworks"
	items={[
		{ value: 'svelte', label: 'Svelte' },
		{ value: 'vue', label: 'Vue' },
		{ value: 'react', label: 'React' }
	]}
/>
