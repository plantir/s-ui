<script lang="ts">
	import { Countdown } from '$lib/index';
	import { onMount } from 'svelte';

	let value = $state(59);

	onMount(() => {
		const id = setInterval(() => {
			value = value === 0 ? 59 : value - 1;
		}, 1000);
		return () => clearInterval(id);
	});
</script>

<Countdown bind:value digits={2} class="font-mono text-6xl" />
