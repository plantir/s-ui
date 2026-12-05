<script lang="ts">
	import { Mask } from '$lib/index';

	const src = 'https://img.daisyui.com/images/stock/photo-1567653418876-5bb0e566e1c2.webp';
</script>

<div class="flex flex-wrap items-center gap-4">
	<Mask shape="star" half={1} {src} alt="First half star mask" class="h-24 w-24" />
	<Mask shape="star" half={2} {src} alt="Second half star mask" class="h-24 w-24" />
</div>
