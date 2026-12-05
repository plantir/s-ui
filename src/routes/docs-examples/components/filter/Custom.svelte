<script lang="ts">
	import { Filter, FilterItem } from '$lib/index';

	let value = $state<string | null>(null);
</script>

<Filter bind:value name="custom-filter">
	<FilterItem value="design" label="Design">Design</FilterItem>
	<FilterItem value="code" label="Code">Code</FilterItem>
	<FilterItem value="ship" label="Ship">Ship</FilterItem>
</Filter>
