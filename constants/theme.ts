/**
* Below are the colors that are used in the app. The colors are defined in the light and dark mode.
* There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
*/

import { Platform } from 'react-native';

/** Cabza brand colors */
export const CabzaColors = {
  primary: '#E06C00',
  secondary: '#2E2E2E',
  surface: '#F6F6F6',
} as const;

const tintColorLight = CabzaColors.primary;
const tintColorDark = CabzaColors.primary;

export const Colors = {
  light: {
    text: CabzaColors.secondary,
    background: CabzaColors.surface,
    tint: tintColorLight,
    icon: CabzaColors.secondary,
    tabIconDefault: CabzaColors.secondary,
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: CabzaColors.surface,
    background: CabzaColors.secondary,
    tint: tintColorDark,
    icon: CabzaColors.surface,
    tabIconDefault: CabzaColors.surface,
    tabIconSelected: tintColorDark,
  },
};

/** Gilroy – custom font family loaded in _layout */
export const Fonts = {
  gilroyLight: 'Gilroy-Light',
  gilroyMedium: 'Gilroy-Medium',
  gilroyBold: 'Gilroy-Bold',
  gilroyHeavy: 'Gilroy-Heavy',
  ...Platform.select({
    ios: {
      /** iOS `UIFontDescriptorSystemDesignDefault` */
      sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
  }),
};
