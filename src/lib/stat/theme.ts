import { tv, type VariantProps } from 'tailwind-variants';

export type StatsVariants = VariantProps<typeof stats>;
export type StatValueVariants = VariantProps<typeof statValue>;

const divider = 'border-current/10 border-dashed';

export const stats = tv({
	base: 'relative inline-grid overflow-x-auto rounded-2xl bg-white text-gray-900 dark:bg-gray-800 dark:text-white',
	variants: {
		direction: {
			horizontal: `grid-flow-col overflow-x-auto [&>*:not(:last-child)]:border-e [&>*:not(:last-child)]:border-b-0 ${divider}`,
			vertical: `grid-flow-row overflow-x-visible overflow-y-auto [&>*:not(:last-child)]:border-e-0 [&>*:not(:last-child)]:border-b ${divider}`,
			responsive: `grid-flow-row overflow-x-visible overflow-y-auto [&>*:not(:last-child)]:border-e-0 [&>*:not(:last-child)]:border-b lg:grid-flow-col lg:overflow-x-auto lg:overflow-y-visible lg:[&>*:not(:last-child)]:border-e lg:[&>*:not(:last-child)]:border-b-0 ${divider}`
		}
	},
	defaultVariants: {
		direction: 'horizontal'
	}
});

export const stat = tv({
	slots: {
		base: 'inline-grid w-full grid-cols-1 gap-x-4 px-6 py-4',
		title: 'col-start-1 text-xs whitespace-nowrap text-gray-500 dark:text-gray-400',
		value: 'col-start-1 text-3xl font-extrabold whitespace-nowrap',
		desc: 'col-start-1 text-xs whitespace-nowrap text-gray-500 dark:text-gray-400',
		figure: 'col-start-2 row-span-3 row-start-1 place-self-center justify-self-end',
		actions: 'col-start-1 mt-2 flex flex-wrap gap-2 whitespace-nowrap'
	},
	variants: {
		center: {
			true: { base: 'place-items-center text-center' }
		}
	}
});

export const statValue = tv({
	base: 'col-start-1 text-3xl font-extrabold whitespace-nowrap',
	variants: {
		color: {
			gray: '',
			primary: 'text-primary-600 dark:text-primary-400',
			secondary: 'text-secondary-600 dark:text-secondary-400',
			green: 'text-green-600 dark:text-green-400',
			red: 'text-red-600 dark:text-red-400',
			yellow: 'text-yellow-500',
			blue: 'text-blue-600 dark:text-blue-400'
		}
	},
	defaultVariants: {
		color: 'gray'
	}
});
