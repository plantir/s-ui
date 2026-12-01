<script lang="ts">
	import { Stat, StatDesc, StatFigure, Stats, StatTitle, StatValue } from '$lib/index';
</script>

<Stats class="shadow">
	<Stat>
		<StatFigure class="text-primary-600">
			<svg class="inline-block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
				/>
			</svg>
		</StatFigure>
		<StatTitle>Total Likes</StatTitle>
		<StatValue color="primary">25.6K</StatValue>
		<StatDesc>21% more than last month</StatDesc>
	</Stat>
	<Stat>
		<StatFigure class="text-secondary-600">
			<svg class="inline-block h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M13 10V3L4 14h7v7l9-11h-7z"
				/>
			</svg>
		</StatFigure>
		<StatTitle>Page Views</StatTitle>
		<StatValue color="secondary">2.6M</StatValue>
		<StatDesc>21% more than last month</StatDesc>
	</Stat>
</Stats>
