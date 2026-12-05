<script lang="ts">
	import { Swap } from '$lib/index';
</script>

<Swap label="Toggle power">
	{#snippet on()}ON{/snippet}
	{#snippet off()}OFF{/snippet}
</Swap>
