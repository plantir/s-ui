<script lang="ts">
	import { Swap } from '$lib/index';
</script>

<Swap effect="flip" class="text-9xl" label="Toggle mood">
	{#snippet on()}😈{/snippet}
	{#snippet off()}😇{/snippet}
</Swap>
