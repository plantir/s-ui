import { tv, type VariantProps } from 'tailwind-variants';

export type MenuVariants = VariantProps<typeof menu>;
export type MenuItemVariants = VariantProps<typeof menuItem>;

export const menu = tv({
	base: 'sui-menu text-gray-900 dark:text-white',
	variants: {
		size: {
			xs: 'sui-menu-xs',
			sm: 'sui-menu-sm',
			md: '',
			lg: 'sui-menu-lg',
			xl: 'sui-menu-xl'
		},
		direction: {
			vertical: 'sui-menu-vertical',
			horizontal: 'sui-menu-horizontal',
			responsive: 'sui-menu-vertical sui-menu-responsive'
		},
		paged: {
			true: 'sui-menu-paged'
		}
	},
	defaultVariants: {
		size: 'md',
		direction: 'vertical',
		paged: false
	}
});

export const menuItem = tv({
	slots: {
		base: '',
		control:
			'w-full bg-transparent text-inherit no-underline focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none'
	},
	variants: {
		active: {
			true: { control: 'sui-menu-active' }
		},
		disabled: {
			true: { base: 'sui-menu-disabled' }
		}
	}
});

export const menuTitle = tv({
	base: 'sui-menu-title'
});

export const menuDetails = tv({
	slots: {
		base: '',
		summary: 'cursor-pointer',
		list: 'sui-menu-dropdown m-0 list-none p-0',
		toggle: 'sui-menu-dropdown-toggle cursor-pointer'
	},
	variants: {
		open: {
			true: { list: 'sui-menu-dropdown-show', toggle: 'sui-menu-dropdown-show' }
		}
	}
});
