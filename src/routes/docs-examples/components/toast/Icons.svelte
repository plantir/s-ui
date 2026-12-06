<script lang="ts">
	import { Toast } from "$lib/index";
	import { ImageOutline } from '$icons/sui';
</script>

<Toast>
	{#snippet icon()}
		<ImageOutline class="h-6 w-6" />
	{/snippet}
	There is a box icon.
</Toast>

<Toast>No icon at all.</Toast>
