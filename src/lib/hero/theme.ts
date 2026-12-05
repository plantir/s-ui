import { tv, type VariantProps } from 'tailwind-variants';

export type HeroVariants = VariantProps<typeof hero>;
export type HeroContentVariants = VariantProps<typeof heroContent>;

export const hero = tv({
	slots: {
		base: 'grid w-full place-items-center bg-cover bg-center [&>*]:col-start-1 [&>*]:row-start-1',
		overlay: 'col-start-1 row-start-1 h-full w-full bg-gray-900/50'
	}
});

export const heroContent = tv({
	base: 'isolate flex max-w-7xl items-center justify-center gap-4 p-4 text-gray-900 dark:text-white',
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
