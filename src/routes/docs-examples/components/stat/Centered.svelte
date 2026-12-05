<script lang="ts">
	import { Stat, StatDesc, Stats, StatTitle, StatValue } from '$lib/index';
</script>

<Stats class="shadow">
	<Stat center>
		<StatTitle>Downloads</StatTitle>
		<StatValue>31K</StatValue>
		<StatDesc>From January 1st to February 1st</StatDesc>
	</Stat>
	<Stat center>
		<StatTitle>Users</StatTitle>
		<StatValue color="secondary">4,200</StatValue>
		<StatDesc class="text-secondary-600">↗︎ 40 (2%)</StatDesc>
	</Stat>
	<Stat center>
		<StatTitle>New Registers</StatTitle>
		<StatValue>1,200</StatValue>
		<StatDesc>↘︎ 90 (14%)</StatDesc>
	</Stat>
</Stats>
