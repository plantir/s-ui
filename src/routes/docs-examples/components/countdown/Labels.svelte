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

<div class="flex gap-5">
	<div>
		<Countdown bind:value={days} class="font-mono text-4xl" />
		days
	</div>
	<div>
		<Countdown bind:value={hours} class="font-mono text-4xl" />
		hours
	</div>
	<div>
		<Countdown bind:value={minutes} class="font-mono text-4xl" />
		min
	</div>
	<div>
		<Countdown bind:value={seconds} class="font-mono text-4xl" />
		sec
	</div>
</div>
