<script lang="ts">
	import { Filter } from '$lib/index';

	let value = $state<string[]>([]);
</script>

<Filter
	bind:value
	name="libs"
	multiple
	items={[
		{ value: 'svelte', label: 'Svelte' },
		{ value: 'vue', label: 'Vue' },
		{ value: 'react', label: 'React' }
	]}
/>
