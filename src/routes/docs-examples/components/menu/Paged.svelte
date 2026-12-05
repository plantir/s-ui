<script lang="ts">
	import { Menu, MenuDetails, MenuItem } from '$lib/index';
</script>

<Menu paged class="h-56 w-56 rounded-2xl bg-gray-100 dark:bg-gray-800">
	<MenuItem>Home</MenuItem>
	<MenuItem>About</MenuItem>
	<MenuDetails label="Products">
		<MenuItem>All products</MenuItem>
		<MenuItem>Electronics</MenuItem>
		<MenuItem>Clothing</MenuItem>
	</MenuDetails>
</Menu>
