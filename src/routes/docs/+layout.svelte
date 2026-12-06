<script lang="ts">
	import SuiLayout from '../layouts/SuiLayout.svelte';
	import ComponentsLayout from '../layouts/ComponentsLayout.svelte';

	let { data, children } = $props();
</script>

<SuiLayout>
	<ComponentsLayout {data}>
		{@render children()}
	</ComponentsLayout>
</SuiLayout>
