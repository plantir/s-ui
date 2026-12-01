<script lang="ts">
	import { Menu, MenuDetails, MenuItem } from '$lib/index';
</script>

<Menu class="w-56 rounded-2xl bg-gray-100 dark:bg-gray-800">
	<MenuItem>Item 1</MenuItem>
	<MenuDetails label="Parent">
		<MenuItem>Submenu 1</MenuItem>
		<MenuItem>Submenu 2</MenuItem>
	</MenuDetails>
	<MenuItem>Item 3</MenuItem>
</Menu>
