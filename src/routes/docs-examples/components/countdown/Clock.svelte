<script lang="ts">
	import { Countdown, CountdownDigit } from '$lib/index';
	import { onMount } from 'svelte';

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
			hours = hours === 0 ? 99 : hours - 1;
		}, 1000);
		return () => clearInterval(id);
	});
</script>

<Countdown class="font-mono text-2xl">
	<CountdownDigit bind:value={hours} />
	h
	<CountdownDigit bind:value={minutes} digits={2} />
	m
	<CountdownDigit bind:value={seconds} digits={2} />
	s
</Countdown>
