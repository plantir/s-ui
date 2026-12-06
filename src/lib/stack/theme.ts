import { tv, type VariantProps } from 'tailwind-variants';

export type StackVariants = VariantProps<typeof stack>;

const child =
	'[&>*]:h-full [&>*]:w-full [&>*:nth-child(n+2)]:opacity-70 [&>*:nth-child(2)]:z-[2] [&>*:nth-child(2)]:opacity-90 [&>*:nth-child(1)]:z-[3]';

export const stack = tv({
	base: `inline-grid grid-cols-[3px_4px_1fr_4px_3px] grid-rows-[3px_4px_1fr_4px_3px] text-gray-900 dark:text-white ${child}`,
	variants: {
		align: {
			bottom:
				'[&>*]:col-[3/4] [&>*]:row-[3/6] [&>*:nth-child(2)]:col-[2/5] [&>*:nth-child(2)]:row-[2/5] [&>*:nth-child(1)]:col-[1/6] [&>*:nth-child(1)]:row-[1/4]',
			top: '[&>*]:col-[3/4] [&>*]:row-[1/4] [&>*:nth-child(2)]:col-[2/5] [&>*:nth-child(2)]:row-[2/5] [&>*:nth-child(1)]:col-[1/6] [&>*:nth-child(1)]:row-[3/6]',
			start:
				'[&>*]:col-[1/4] [&>*]:row-[3/4] [&>*:nth-child(2)]:col-[2/5] [&>*:nth-child(2)]:row-[2/5] [&>*:nth-child(1)]:col-[3/6] [&>*:nth-child(1)]:row-[1/6]',
			end: '[&>*]:col-[3/6] [&>*]:row-[3/4] [&>*:nth-child(2)]:col-[2/5] [&>*:nth-child(2)]:row-[2/5] [&>*:nth-child(1)]:col-[1/4] [&>*:nth-child(1)]:row-[1/6]'
		}
	},
	defaultVariants: {
		align: 'bottom'
	}
});
