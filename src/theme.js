// src/theme.js
import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  colors: {
    minimal: {
      accent: '#0F172A',
      highlight: {
        light: '#0F766E',
        dark: '#34D399',
      },
      background: {
        light: '#FAF9F6',
        dark: '#09090B',
      },
      surface: {
        light: '#FFFFFF',
        dark: '#121216',
      },
      subtle: {
        light: '#F1F5F9',
        dark: '#1A1A21',
      },
      border: {
        light: 'rgba(15, 23, 42, 0.11)',
        dark: 'rgba(255, 255, 255, 0.11)',
      },
      text: {
        light: '#0F172A',
        dark: '#F8FAFC',
      },
      secondary: {
        light: '#475569',
        dark: '#A1A1AA',
      },
    },
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === 'light' ? 'minimal.background.light' : 'minimal.background.dark',
        color: props.colorMode === 'light' ? 'minimal.text.light' : 'minimal.text.dark',
        fontFeatureSettings: '"cv02", "cv03", "cv04", "cv11"',
      },
      'main:focus': {
        outline: 'none',
      },
    }),
  },
  fonts: {
    heading: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});

export default theme;
