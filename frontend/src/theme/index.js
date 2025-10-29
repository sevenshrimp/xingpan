import { extendTheme } from 'native-base';

export const theme = extendTheme({
  colors: {
    // 主色调 - 星空蓝
    primary: {
      50: '#e6e6ff',
      100: '#b3b3ff',
      200: '#8080ff',
      300: '#4d4dff',
      400: '#1a1aff',
      500: '#0000ff', // 主色
      600: '#0000cc',
      700: '#000099',
      800: '#000066',
      900: '#000033',
    },
    // 辅助色 - 神秘紫
    secondary: {
      50: '#f0e6ff',
      100: '#d1b3ff',
      200: '#b380ff',
      300: '#944dff',
      400: '#751aff',
      500: '#5700ff', // 辅助色
      600: '#4600cc',
      700: '#340099',
      800: '#230066',
      900: '#110033',
    },
    // 背景色 - 星空黑
    background: {
      light: '#1a1a3a',
      DEFAULT: '#0a0a2a',
      dark: '#05051a',
    },
    // 文字颜色
    text: {
      light: '#ffffff',
      DEFAULT: '#e0e0e0',
      dark: '#b0b0b0',
    },
    // 功能色
    success: '#4CAF50',
    warning: '#FF9800',
    error: '#F44336',
    info: '#2196F3',
  },
  fonts: {
    heading: 'System',
    body: 'System',
    mono: 'System',
  },
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: 8,
      },
      defaultProps: {
        colorScheme: 'primary',
      },
    },
    Card: {
      baseStyle: {
        backgroundColor: '#1a1a3a',
        borderRadius: 12,
        padding: 16,
      },
    },
  },
});