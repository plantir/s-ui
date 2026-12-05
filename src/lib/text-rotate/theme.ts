import { tv, type VariantProps } from 'tailwind-variants';

export type TextRotateVariants = VariantProps<typeof textRotate>;

export const textRotate = tv({
	slots: {
		base: 'sui-text-rotate inline-block h-[1lh] overflow-hidden align-bottom whitespace-nowrap text-gray-900 [transition-property:none] hover:[&>*]:[animation-play-state:paused] dark:text-white',
		track: 'grid h-[calc(var(--items,1)*100%)] justify-items-start',
		item: 'content-baseline [clip-path:inset(0.5px_0_0.5px_0)]'
	}
});
