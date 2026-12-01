<script lang="ts">
	import { Button, Stat, StatActions, Stats, StatTitle, StatValue } from '$lib/index';
</script>

<Stats class="border border-gray-200 dark:border-gray-700">
	<Stat>
		<StatTitle>Account balance</StatTitle>
		<StatValue>$89,400</StatValue>
		<StatActions>
			<Button size="xs" color="green">Add funds</Button>
		</StatActions>
	</Stat>
	<Stat>
		<StatTitle>Current balance</StatTitle>
		<StatValue>$89,400</StatValue>
		<StatActions>
			<Button size="xs" color="alternative">Withdrawal</Button>
			<Button size="xs" color="alternative">Deposit</Button>
		</StatActions>
	</Stat>
</Stats>
