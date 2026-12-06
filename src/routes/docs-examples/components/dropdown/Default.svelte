<script lang="ts">
	import { Button, Dropdown, DropdownItem } from "$lib/index";
	import { ChevronDownOutline } from '$icons/sui';
</script>

<Button>Dropdown button<ChevronDownOutline class="ms-2 h-6 w-6 text-white" /></Button>
<Dropdown simple>
	<DropdownItem>Dashboard</DropdownItem>
	<DropdownItem>Settings</DropdownItem>
	<DropdownItem>Earnings</DropdownItem>
	<DropdownItem>Sign out</DropdownItem>
</Dropdown>
