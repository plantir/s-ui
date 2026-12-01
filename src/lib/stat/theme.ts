import { tv, type VariantProps } from 'tailwind-variants';

export type StatsVariants = VariantProps<typeof stats>;
export type StatValueVariants = VariantProps<typeof statValue>;

export const stats = tv({
	base: 'sui-stats bg-white text-gray-900 dark:bg-gray-800 dark:text-white',
	variants: {
		direction: {
			horizontal: 'sui-stats-horizontal',
			vertical: 'sui-stats-vertical',
			responsive: 'sui-stats-vertical sui-stats-responsive'
		}
	},
	defaultVariants: {
		direction: 'horizontal'
	}
});

export const stat = tv({
	slots: {
		base: 'sui-stat',
		title: 'sui-stat-title text-gray-500 dark:text-gray-400',
		value: 'sui-stat-value',
		desc: 'sui-stat-desc text-gray-500 dark:text-gray-400',
		figure: 'sui-stat-figure',
		actions: 'sui-stat-actions mt-2 flex flex-wrap gap-2'
	},
	variants: {
		center: {
			true: { base: 'place-items-center text-center' }
		}
	}
});

export const statValue = tv({
	base: 'sui-stat-value',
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
