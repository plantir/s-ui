<script lang="ts">
	import { DarkMode } from "$lib/index";
	import { ThumbsUpSolid, ThumbsDownSolid } from '$icons/sui';
</script>

<DarkMode class="text-lg">
	{#snippet lightIcon()}
		<ThumbsUpSolid color="red" />
	{/snippet}
	{#snippet darkIcon()}
		<ThumbsDownSolid color="green" />
	{/snippet}
</DarkMode>
