<script lang="ts">
	import { Clipboard, Input, Tooltip } from "$lib/index";
	import { CheckOutline, ClipboardCleanOutline } from '$icons/sui';

	let value = $state('npm install s-ui');
</script>

<div class="max-w-[16rem]">
	<Input bind:value>
		{#snippet right()}
			<Clipboard bind:value embedded color="alternative" class="rounded-sm">
				{#snippet children(success)}
					<Tooltip isOpen={success}>{success ? 'Copied' : 'Copy to clipboard'}</Tooltip>
					{#if success}<CheckOutline class="h-4 w-4" />{:else}<ClipboardCleanOutline
							class="h-4 w-4"
						/>{/if}
				{/snippet}
			</Clipboard>
		{/snippet}
	</Input>
</div>
