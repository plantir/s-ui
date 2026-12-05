<script lang="ts">
	import { Swap } from '$lib/index';
</script>

<div class="flex gap-8 text-6xl">
	<Swap active={false}>
		{#snippet on()}🥵{/snippet}
		{#snippet off()}🥶{/snippet}
	</Swap>
	<Swap active={true}>
		{#snippet on()}🥳{/snippet}
		{#snippet off()}😭{/snippet}
	</Swap>
</div>
