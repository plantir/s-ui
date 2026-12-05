<script lang="ts">
	import { Swap } from '$lib/index';
</script>

<Swap
	effect="rotate"
	label="Toggle menu"
	class="inline-flex size-12 items-center justify-center rounded-full border border-gray-200 dark:border-gray-600"
>
	{#snippet on()}
		<svg
			class="fill-current"
			xmlns="http://www.w3.org/2000/svg"
			width="32"
			height="32"
			viewBox="0 0 512 512"
		>
			<polygon
				points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49"
			/>
		</svg>
	{/snippet}
	{#snippet off()}
		<svg
			class="fill-current"
			xmlns="http://www.w3.org/2000/svg"
			width="32"
			height="32"
			viewBox="0 0 512 512"
		>
			<path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
		</svg>
	{/snippet}
</Swap>
