import { tv, type VariantProps } from 'tailwind-variants';

export type SwapVariants = VariantProps<typeof swap>;

export const swap = tv({
	slots: {
		base: 'group relative inline-grid cursor-pointer place-content-center align-middle select-none text-gray-900 dark:text-white [&>*]:col-start-1 [&>*]:row-start-1 motion-safe:[&>*]:transition-[transform,rotate,opacity] motion-safe:[&>*]:duration-200 motion-safe:[&>*]:ease-out',
		on: 'col-start-1 row-start-1',
		off: 'col-start-1 row-start-1',
		indeterminate: 'col-start-1 row-start-1 opacity-0 group-has-[:indeterminate]:opacity-100',
		input: 'sr-only'
	},
	variants: {
		effect: {
			none: '',
			rotate: '',
			flip: { base: '[transform-style:preserve-3d] perspective-[20rem]' }
		},
		active: {
			true: {
				on: 'opacity-100',
				off: 'opacity-0'
			},
			false: {
				on: 'opacity-0 group-has-[:checked]:opacity-100',
				off: 'group-has-[:checked]:opacity-0 group-has-[:indeterminate]:opacity-0'
			}
		}
	},
	compoundVariants: [
		{
			effect: 'rotate',
			active: false,
			class: {
				on: 'rotate-45 group-has-[:checked]:rotate-0',
				off: 'group-has-[:checked]:-rotate-45'
			}
		},
		{
			effect: 'rotate',
			active: true,
			class: {
				on: 'rotate-0',
				off: '-rotate-45'
			}
		},
		{
			effect: 'flip',
			active: false,
			class: {
				on: 'rotate-y-180 backface-hidden group-has-[:checked]:rotate-y-0',
				off: 'group-has-[:checked]:-rotate-y-180 group-has-[:checked]:backface-hidden group-has-[:checked]:opacity-100',
				indeterminate: 'rotate-y-180 backface-hidden'
			}
		},
		{
			effect: 'flip',
			active: true,
			class: {
				on: 'rotate-y-0',
				off: '-rotate-y-180 backface-hidden opacity-100'
			}
		}
	],
	defaultVariants: {
		effect: 'none',
		active: false
	}
});
