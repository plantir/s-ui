<script lang="ts">
	import { Input, Label, Button } from "$lib/index";
	import { SearchOutline } from '$icons/sui';
</script>

<form>
	<Label for="search" class="mb-2 block">Your Email</Label>
	<Input id="search" placeholder="Search" size="lg" class="ps-9">
		{#snippet left()}
			<SearchOutline class="h-6 w-6 text-body" />
		{/snippet}
		{#snippet right()}
			<Button size="sm" type="submit">Search</Button>
		{/snippet}
	</Input>
</form>
