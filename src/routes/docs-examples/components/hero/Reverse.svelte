<script lang="ts">
	import { Button, Hero, HeroContent } from '$lib/index';
</script>

<Hero class="min-h-80 rounded-xl bg-gray-100 dark:bg-gray-800">
	<HeroContent direction="reverse-row">
		<img
			alt="Hero figure reverse"
			src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
			class="max-w-sm rounded-lg shadow-2xl"
		/>
		<div class="text-gray-900 dark:text-white">
			<h1 class="text-5xl font-bold">Box Office News!</h1>
			<p class="py-6">
				Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
				quasi. In deleniti eaque aut repudiandae et a id nisi.
			</p>
			<Button>Get Started</Button>
		</div>
	</HeroContent>
</Hero>
