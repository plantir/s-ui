import { tv, type VariantProps } from 'tailwind-variants';

export type FilterVariants = VariantProps<typeof filter>;

export const filter = tv({
	slots: {
		base: 'sui-filter flex flex-wrap items-center [&>*+*]:ms-1',
		item: 'sui-filter-item inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-900 scale-100 hover:bg-gray-100 focus-within:ring-2 focus-within:ring-primary-500 focus-within:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 [&:has(:checked)]:border-gray-900 [&:has(:checked)]:bg-gray-900 [&:has(:checked)]:text-white hover:[&:has(:checked)]:bg-gray-900 dark:[&:has(:checked)]:border-gray-100 dark:[&:has(:checked)]:bg-gray-100 dark:[&:has(:checked)]:text-gray-900 dark:hover:[&:has(:checked)]:bg-gray-100',
		reset:
			'sui-filter-reset inline-flex size-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white text-lg leading-none text-gray-900 scale-100 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700',
		input: 'sr-only'
	}
});
