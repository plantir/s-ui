import { tv, type VariantProps } from 'tailwind-variants';

export type StackVariants = VariantProps<typeof stack>;

export const stack = tv({
	base: 'sui-stack text-gray-900 dark:text-white',
	variants: {
		align: {
			top: 'sui-stack-top',
			bottom: 'sui-stack-bottom',
			start: 'sui-stack-start',
			end: 'sui-stack-end'
		}
	},
	defaultVariants: {
		align: 'bottom'
	}
});
