import { tv, type VariantProps } from 'tailwind-variants';

export type HeroVariants = VariantProps<typeof hero>;
export type HeroContentVariants = VariantProps<typeof heroContent>;

export const hero = tv({
	slots: {
		base: 'sui-hero',
		overlay: 'sui-hero-overlay'
	}
});

export const heroContent = tv({
	base: 'sui-hero-content text-gray-900 dark:text-white',
	variants: {
		align: {
			start: 'items-start justify-start text-start',
			center: 'items-center justify-center text-center',
			end: 'items-end justify-end text-end'
		},
		direction: {
			col: 'flex-col',
			row: 'flex-col lg:flex-row',
			'reverse-row': 'flex-col lg:flex-row-reverse'
		}
	},
	defaultVariants: {
		align: 'center',
		direction: 'col'
	}
});
