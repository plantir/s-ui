<script lang="ts">
	import { ProgressStepper } from "$lib/index";
	import { CheckOutline, UserSolid, CreditCardSolid } from '$icons/sui';
</script>

<ProgressStepper steps={[{ status: 'completed' }, { status: 'current' }, { status: 'pending' }]} />

<ProgressStepper
	steps={[
		{ status: 'completed', icon: CheckOutline },
		{ status: 'current', icon: UserSolid },
		{ status: 'pending', icon: CreditCardSolid }
	]}
/>
