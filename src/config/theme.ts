export const themes = {
  light: {
    name: 'light',
    label: 'Light',
    colors: {
      '--editor-bg': '#ffffff',
      '--editor-fg': '#24292f',
      '--editor-border': '#d0d7de',
      '--editor-accent': '#0969da',
      '--editor-comment': '#6a737d',
      '--editor-keyword': '#cf222e',
      '--editor-string': '#1a7f37',
      '--editor-number': '#0550ae',
      '--editor-function': '#8250df',
      '--editor-class': '#953800',
      '--editor-tag': '#cf222e',
      '--editor-attr': '#953800',
      '--sidebar-bg': '#f6f8fa',
      '--sidebar-border': '#d0d7de',
      '--card-bg': '#ffffff',
      '--card-border': '#d0d7de',
      '--button-primary-bg': '#0969da',
      '--button-primary-fg': '#ffffff',
      '--button-secondary-bg': '#f3f4f6',
      '--button-secondary-fg': '#1f2937',
      '--input-bg': '#ffffff',
      '--input-border': '#d0d7de',
      '--input-focus': '#0969da',
    },
  },
  dark: {
    name: 'dark',
    label: 'Dark',
    colors: {
      '--editor-bg': '#1e1e1e',
      '--editor-fg': '#d4d4d4',
      '--editor-border': '#3c3c3c',
      '--editor-accent': '#007acc',
      '--editor-comment': '#6a9955',
      '--editor-keyword': '#c586c0',
      '--editor-string': '#ce9178',
      '--editor-number': '#b5cea8',
      '--editor-function': '#dcdcaa',
      '--editor-class': '#4ec9b0',
      '--editor-tag': '#569cd6',
      '--editor-attr': '#9cdcfe',
      '--sidebar-bg': '#252526',
      '--sidebar-border': '#3c3c3c',
      '--card-bg': '#2d2d2d',
      '--card-border': '#3c3c3c',
      '--button-primary-bg': '#0e639c',
      '--button-primary-fg': '#ffffff',
      '--button-secondary-bg': '#3c3c3c',
      '--button-secondary-fg': '#d4d4d4',
      '--input-bg': '#3c3c3c',
      '--input-border': '#3c3c3c',
      '--input-focus': '#007acc',
    },
  },
};

export const defaultTheme = 'system';

export function getThemeColors(theme: 'light' | 'dark') {
  return themes[theme].colors;
}

export function applyTheme(theme: 'light' | 'dark') {
  const colors = getThemeColors(theme);
  const root = document.documentElement;
  Object.entries(colors).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.classList.remove('light', 'dark');
  root.classList.add(theme);
}