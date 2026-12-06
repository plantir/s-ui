import { tv, type VariantProps } from 'tailwind-variants';

export type MaskVariants = VariantProps<typeof mask>;

export const mask = tv({
	base: 'sui-mask inline-block align-middle [mask-repeat:no-repeat]',
	variants: {
		shape: {
			squircle: 'sui-mask-squircle',
			heart: 'sui-mask-heart',
			hexagon: 'sui-mask-hexagon',
			'hexagon-2': 'sui-mask-hexagon-2',
			decagon: 'sui-mask-decagon',
			pentagon: 'sui-mask-pentagon',
			diamond: 'sui-mask-diamond',
			square: 'sui-mask-square',
			circle: 'sui-mask-circle',
			star: 'sui-mask-star',
			'star-2': 'sui-mask-star-2',
			triangle: 'sui-mask-triangle',
			'triangle-2': 'sui-mask-triangle-2',
			'triangle-3': 'sui-mask-triangle-3',
			'triangle-4': 'sui-mask-triangle-4'
		},
		half: {
			1: 'sui-mask-half-1',
			2: 'sui-mask-half-2'
		}
	},
	defaultVariants: {
		shape: 'squircle'
	}
});
