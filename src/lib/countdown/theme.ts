import { tv, type VariantProps } from 'tailwind-variants';

// Variants
export type CountdownVariants = VariantProps<typeof countdown>;

export const countdown = tv({
	slots: {
		base: 'countdown',
		digit: ''
	}
});
