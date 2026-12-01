import { tv, type VariantProps } from 'tailwind-variants';

export type SwapVariants = VariantProps<typeof swap>;

export const swap = tv({
	slots: {
		base: 'sui-swap text-gray-900 dark:text-white',
		on: 'sui-swap-on',
		off: 'sui-swap-off',
		indeterminate: 'sui-swap-indeterminate',
		input: 'sr-only'
	},
	variants: {
		effect: {
			none: '',
			rotate: { base: 'sui-swap-rotate' },
			flip: { base: 'sui-swap-flip' }
		},
		active: {
			true: { base: 'sui-swap-active' }
		}
	},
	defaultVariants: {
		effect: 'none',
		active: false
	}
});
