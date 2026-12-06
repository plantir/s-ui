<script lang="ts">
	import { Label, Timepicker } from "$lib/index";
	import { ClockOutline } from '$icons/sui';
</script>

<Label>Select Time (S-UI Icon):</Label>
<Timepicker Icon={ClockOutline} iconClass="text-red-500" />

<Label>Select Time (Default icon):</Label>
<Timepicker />
