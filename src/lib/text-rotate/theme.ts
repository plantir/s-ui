import { tv, type VariantProps } from 'tailwind-variants';

export type TextRotateVariants = VariantProps<typeof textRotate>;

export const textRotate = tv({
	slots: {
		base: 'sui-text-rotate text-gray-900 dark:text-white',
		track: '',
		item: ''
	}
});
