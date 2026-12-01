<script lang="ts">
	import { Menu, MenuItem } from '$lib/index';

	const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
</script>

<div class="flex flex-wrap items-start gap-4">
	{#each sizes as size (size)}
		<Menu {size} class="w-40 rounded-2xl bg-gray-100 dark:bg-gray-800">
			<MenuItem>{size}</MenuItem>
			<MenuItem>Item 2</MenuItem>
		</Menu>
	{/each}
</div>
