import { tv, type VariantProps } from "tailwind-variants";

export type AndroidVariants = VariantProps<typeof android> ;

// Android
const android = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-xl h-[600px] w-[300px] shadow-xl",
    slot: "rounded-xl overflow-hidden w-[272px] h-[572px] bg-white dark:bg-gray-800",
    top: "w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute",
    leftTop: "h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg",
    leftMid: "h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg",
    leftBot: "h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg",
    right: "h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"
  }
});

export type DefaultMockupVariants = VariantProps<typeof defaultMockup> ;

// DefaultMockup
const defaultMockup = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px]",
    slot: "rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white dark:bg-gray-800",
    top: "h-[32px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg",
    leftTop: "h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg",
    leftBot: "h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg",
    right: "h-[64px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"
  }
});

export type DesktopVariants = VariantProps<typeof desktop>;

// Desktop
const desktop = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[16px] rounded-t-xl h-[172px] max-w-[301px] md:h-[294px] md:max-w-[512px]",
    inner: "rounded-xl overflow-hidden h-[140px] md:h-[262px]",
    bot: "relative mx-auto bg-gray-900 dark:bg-gray-700 rounded-b-xl h-[24px] max-w-[301px] md:h-[42px] md:max-w-[512px]",
    botUnder: "relative mx-auto bg-gray-800 rounded-b-xl h-[55px] max-w-[83px] md:h-[95px] md:max-w-[142px]"
  }
});

export type IosVariants = VariantProps<typeof ios> ;

// ios
const ios = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl",
    slot: "rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white dark:bg-gray-800",
    top: "w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute",
    leftTop: "h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg",
    leftBot: "h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg",
    right: "h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"
  }
});

export type LaptopVariants = VariantProps<typeof laptop> ;

// laptop
const laptop = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[8px] rounded-t-xl h-[172px] max-w-[301px] md:h-[294px] md:max-w-[512px]",
    inner: "rounded-lg overflow-hidden h-[156px] md:h-[278px] bg-white dark:bg-gray-800",
    bot: "relative mx-auto bg-gray-900 dark:bg-gray-700 rounded-b-xl rounded-t-sm h-[17px] max-w-[351px] md:h-[21px] md:max-w-[597px]",
    botCen: "absolute left-1/2 top-0 -translate-x-1/2 rounded-b-xl w-[56px] h-[5px] md:w-[96px] md:h-[8px] bg-gray-800"
  }
});

export type SmartwatchVariants = VariantProps<typeof smartwatch> ;

// smartwatch
const smartwatch = tv({
  slots: {
    base: "relative mx-auto bg-gray-800 dark:bg-gray-700 rounded-t-[2.5rem] h-[63px] max-w-[133px]",
    slot: "rounded-[2rem] overflow-hidden h-[193px] w-[188px]",
    rightTop: "h-[41px] w-[6px] bg-gray-800 dark:bg-gray-800 absolute -right-[16px] top-[40px] rounded-r-lg",
    rightBot: "h-[32px] w-[6px] bg-gray-800 dark:bg-gray-800 absolute -right-[16px] top-[88px] rounded-r-lg",
    top: "relative mx-auto border-gray-900 dark:bg-gray-800 dark:border-gray-800 border-[10px] rounded-[2.5rem] h-[213px] w-[208px]",
    bot: "relative mx-auto bg-gray-800 dark:bg-gray-700 rounded-b-[2.5rem] h-[63px] max-w-[133px]"
  }
});

export type TabletVariants = VariantProps<typeof tablet>;

// tablet
const tablet = tv({
  slots: {
    base: "relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[454px] max-w-[341px] md:h-[682px] md:max-w-[512px]",
    slot: "rounded-[2rem] overflow-hidden h-[426px] md:h-[654px] bg-white dark:bg-gray-800",
    leftTop: "h-[32px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg",
    leftMid: "h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg",
    leftBot: "h-[46px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg",
    right: "h-[64px] w-[3px] bg-gray-800 dark:bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"
  }
});

export type BrowserMockupVariants = VariantProps<typeof browserMockup>;
export type CodeMockupVariants = VariantProps<typeof codeMockup>;
export type WindowMockupVariants = VariantProps<typeof windowMockup>;

const browserMockup = tv({
  slots: {
    base: "relative w-full overflow-hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white",
    toolbar: "my-3 inline-flex w-full items-center pe-[1.4em] rtl:flex-row-reverse before:me-[4.8rem] before:inline-block before:aspect-square before:h-3 before:rounded-full before:opacity-55 before:shadow-[1.4em_0,2.8em_0,4.2em_0] before:content-['']",
    url: "sui-mockup-browser-url mx-auto flex h-full items-center gap-2 overflow-hidden rounded-lg bg-gray-100 px-3 py-1 text-xs text-ellipsis whitespace-nowrap text-gray-900 [direction:ltr] dark:bg-gray-700 dark:text-gray-50",
    content: "grid h-80 place-content-center border-t border-gray-200 text-gray-900 dark:border-gray-700 dark:text-white"
  }
});

const codeMockup = tv({
  slots: {
    base: "relative w-full overflow-hidden overflow-x-auto rounded-2xl py-5 text-sm [direction:ltr] before:ms-5 before:mb-4 before:block before:size-3 before:rounded-full before:opacity-55 before:shadow-[1.4em_0,2.8em_0,4.2em_0] before:content-['']",
    line: "px-4"
  },
  variants: {
    color: {
      default: { base: "bg-gray-900 text-gray-100" },
      primary: { base: "bg-primary-700 text-white" }
    }
  },
  defaultVariants: {
    color: "default"
  }
});

const codeMockupLine = tv({
  base: "w-max min-w-full px-4 pe-5 before:me-[2ch] before:content-[''] data-[prefix]:before:inline-block data-[prefix]:before:w-8 data-[prefix]:before:text-end data-[prefix]:before:opacity-50 data-[prefix]:before:content-[attr(data-prefix)]",
  variants: {
    tone: {
      default: "",
      warning: "text-amber-300",
      success: "text-green-400",
      error: "bg-amber-400 text-gray-900"
    }
  },
  defaultVariants: {
    tone: "default"
  }
});

const windowMockup = tv({
  slots: {
    base: "relative flex w-full flex-col overflow-hidden overflow-x-auto rounded-2xl border border-gray-200 bg-white pt-5 text-gray-900 before:ms-5 before:mb-4 before:block before:aspect-square before:size-3 before:shrink-0 before:self-start before:rounded-full before:opacity-55 before:shadow-[1.4em_0,2.8em_0,4.2em_0] before:content-[''] rtl:before:self-end dark:border-gray-700 dark:bg-gray-800 dark:text-white",
    content: "grid h-80 place-content-center border-t border-gray-200 text-gray-900 dark:border-gray-700 dark:text-white"
  }
});

export { android, defaultMockup, desktop, ios, laptop, smartwatch, tablet, browserMockup, codeMockup, codeMockupLine, windowMockup };
