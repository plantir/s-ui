<script lang="ts">
	import { Countdown } from '$lib/index';
	import { onMount } from 'svelte';

	let days = $state(15);
	let hours = $state(10);
	let minutes = $state(24);
	let seconds = $state(59);

	onMount(() => {
		const id = setInterval(() => {
			if (seconds > 0) {
				seconds -= 1;
				return;
			}
			seconds = 59;
			if (minutes > 0) {
				minutes -= 1;
				return;
			}
			minutes = 59;
			if (hours > 0) {
				hours -= 1;
				return;
			}
			hours = 23;
			days = days === 0 ? 99 : days - 1;
		}, 1000);
		return () => clearInterval(id);
	});
</script>

<div class="grid auto-cols-max grid-flow-col gap-5 text-center">
	<div
		class="flex flex-col rounded-lg bg-gray-800 p-2 text-gray-100 dark:bg-gray-200 dark:text-gray-900"
	>
		<Countdown bind:value={days} class="font-mono text-5xl" />
		days
	</div>
	<div
		class="flex flex-col rounded-lg bg-gray-800 p-2 text-gray-100 dark:bg-gray-200 dark:text-gray-900"
	>
		<Countdown bind:value={hours} class="font-mono text-5xl" />
		hours
	</div>
	<div
		class="flex flex-col rounded-lg bg-gray-800 p-2 text-gray-100 dark:bg-gray-200 dark:text-gray-900"
	>
		<Countdown bind:value={minutes} class="font-mono text-5xl" />
		min
	</div>
	<div
		class="flex flex-col rounded-lg bg-gray-800 p-2 text-gray-100 dark:bg-gray-200 dark:text-gray-900"
	>
		<Countdown bind:value={seconds} class="font-mono text-5xl" />
		sec
	</div>
</div>
