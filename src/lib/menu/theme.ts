import { tv, type VariantProps } from 'tailwind-variants';

export type MenuVariants = VariantProps<typeof menu>;
export type MenuItemVariants = VariantProps<typeof menuItem>;
export type MenuTitleVariants = VariantProps<typeof menuTitle>;
export type MenuDetailsVariants = VariantProps<typeof menuDetails>;

const pagedOpen =
	'overflow-hidden [&_li:has(>details[open])~li]:hidden [&_li:has(~li>details[open])]:hidden [&_li>details:not([open])>ul]:invisible [&_li>details:not([open])>ul]:absolute [&_li>details:not([open])>ul]:inset-x-2 [&_li>details:not([open])>ul]:top-[2.5625rem] [&_li>details:not([open])>ul]:bottom-2 [&_ul]:before:hidden';

const chevron =
	'after:pointer-events-none after:block after:size-1.5 after:justify-self-end after:translate-y-[-1px] after:-rotate-[135deg] after:shadow-[2px_2px_inset] after:content-[""] motion-safe:after:transition-[rotate,translate] motion-safe:after:duration-200';

const row =
	'relative grid w-full cursor-pointer grid-flow-col grid-cols-[minmax(auto,max-content)_auto_max-content] items-center gap-2 text-start select-none motion-safe:transition-[color,background-color,box-shadow] motion-safe:duration-200';

export const menu = tv({
	base: 'relative inline-flex w-fit flex-wrap p-2 text-start text-gray-900 dark:text-white',
	variants: {
		size: {
			xs: 'gap-0.5 text-[0.6875rem]',
			sm: 'gap-0.5 text-xs',
			md: 'gap-1 text-sm',
			lg: 'gap-1 text-lg',
			xl: 'gap-1.5 text-[1.375rem]'
		},
		direction: {
			vertical: 'flex-col items-stretch',
			horizontal: 'flex-row items-start',
			responsive: 'flex-col items-stretch lg:flex-row lg:items-start'
		},
		paged: {
			true: pagedOpen,
			false: ''
		}
	},
	defaultVariants: {
		size: 'md',
		direction: 'vertical',
		paged: false
	}
});

export const menuTitle = tv({
	base: 'px-3 py-2 text-sm font-semibold text-gray-900/40 dark:text-white/40'
});

export const menuItem = tv({
	slots: {
		base: 'relative flex shrink-0 flex-col flex-wrap items-stretch',
		separator: 'relative mx-4 my-2 h-px bg-current opacity-10',
		control: `${row} rounded-lg px-3 py-1.5 hover:bg-gray-900/8 focus-visible:bg-gray-900/8 focus-visible:outline-none dark:hover:bg-white/8 dark:focus-visible:bg-white/8`
	},
	variants: {
		size: {
			xs: { control: 'rounded-sm px-2 py-1' },
			sm: { control: 'rounded-md px-2.5 py-1' },
			md: { control: 'rounded-lg px-3 py-1.5' },
			lg: { control: 'rounded-lg px-4 py-1.5' },
			xl: { control: 'rounded-lg px-5 py-1.5' }
		},
		active: {
			true: {
				control:
					'bg-gray-900 font-semibold text-white hover:bg-gray-900 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-100'
			},
			false: ''
		},
		disabled: {
			true: {
				control:
					'pointer-events-none cursor-not-allowed opacity-30 hover:bg-transparent dark:hover:bg-transparent'
			},
			false: ''
		}
	},
	defaultVariants: {
		size: 'md',
		active: false,
		disabled: false
	}
});

export const menuDetails = tv({
	slots: {
		base: 'relative flex shrink-0 flex-col flex-wrap items-stretch',
		details: 'group relative',
		summary: `${row} rounded-lg px-3 py-1.5 list-none hover:bg-gray-900/8 dark:hover:bg-white/8 ${chevron} [&::-webkit-details-marker]:hidden group-open:after:translate-y-px group-open:after:rotate-45`,
		toggle: `${row} rounded-lg px-3 py-1.5 hover:bg-gray-900/8 dark:hover:bg-white/8 ${chevron}`,
		list: 'relative ms-4 hidden ps-2 whitespace-nowrap before:absolute before:start-0 before:top-3 before:bottom-3 before:w-px before:bg-current before:opacity-10',
		back: 'font-semibold'
	},
	variants: {
		size: {
			xs: { summary: 'rounded-sm px-2 py-1', toggle: 'rounded-sm px-2 py-1' },
			sm: { summary: 'rounded-md px-2.5 py-1', toggle: 'rounded-md px-2.5 py-1' },
			md: { summary: 'rounded-lg px-3 py-1.5', toggle: 'rounded-lg px-3 py-1.5' },
			lg: { summary: 'rounded-lg px-4 py-1.5', toggle: 'rounded-lg px-4 py-1.5' },
			xl: { summary: 'rounded-lg px-5 py-1.5', toggle: 'rounded-lg px-5 py-1.5' }
		},
		open: {
			true: { toggle: 'after:translate-y-px after:rotate-45' },
			false: ''
		},
		dropdown: {
			true: '',
			false: { list: 'block' }
		},
		direction: {
			vertical: '',
			horizontal: {
				list: 'absolute start-0 top-full z-10 ms-0 mt-4 rounded-xl bg-white py-2 pe-2 opacity-0 scale-95 shadow-lg before:hidden dark:bg-gray-800'
			},
			responsive: {
				list: 'lg:absolute lg:start-0 lg:top-full lg:z-10 lg:ms-0 lg:mt-4 lg:rounded-xl lg:bg-white lg:py-2 lg:pe-2 lg:opacity-0 lg:scale-95 lg:shadow-lg lg:before:hidden dark:lg:bg-gray-800'
			}
		},
		paged: {
			true: { list: 'before:hidden' },
			false: ''
		}
	},
	compoundVariants: [
		{
			dropdown: true,
			open: true,
			class: { list: 'block' }
		},
		{
			dropdown: true,
			open: false,
			class: { list: 'hidden' }
		},
		{
			direction: 'horizontal',
			open: true,
			class: { list: 'opacity-100 scale-100' }
		},
		{
			direction: 'responsive',
			open: true,
			class: { list: 'lg:opacity-100 lg:scale-100' }
		},
		{
			paged: true,
			open: true,
			class: {
				summary:
					'grid-cols-[auto_1fr] group-open:after:order-first group-open:after:justify-self-start group-open:after:translate-y-px group-open:after:-rotate-45'
			}
		}
	],
	defaultVariants: {
		size: 'md',
		open: false,
		dropdown: false,
		direction: 'vertical',
		paged: false
	}
});
