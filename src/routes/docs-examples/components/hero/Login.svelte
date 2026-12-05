<script lang="ts">
	import { Button, Card, Hero, HeroContent, Input, Label } from '$lib/index';
</script>

<Hero class="min-h-80 rounded-xl bg-gray-100 dark:bg-gray-800">
	<HeroContent direction="reverse-row">
		<div class="text-center text-gray-900 lg:text-start dark:text-white">
			<h1 class="text-5xl font-bold">Login now!</h1>
			<p class="py-6">
				Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
				quasi. In deleniti eaque aut repudiandae et a id nisi.
			</p>
		</div>
		<Card class="w-full max-w-sm shrink-0 shadow-2xl">
			<div class="flex flex-col gap-3 p-2">
				<Label>Email</Label>
				<Input type="email" placeholder="Email" />
				<Label>Password</Label>
				<Input type="password" placeholder="Password" />
				<Button color="dark" class="mt-2">Login</Button>
			</div>
		</Card>
	</HeroContent>
</Hero>
