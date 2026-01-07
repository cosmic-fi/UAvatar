import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Default to dark mode
const defaultTheme = 'dark';

const createThemeStore = () => {
  const { subscribe, set, update } = writable(defaultTheme);

  return {
    subscribe,
    init: () => {
      if (browser) {
        const storedTheme = localStorage.getItem('theme') || defaultTheme;
        set(storedTheme);
        document.documentElement.setAttribute('data-theme', storedTheme);
      }
    },
    toggle: () => {
      update(current => {
        const newTheme = current === 'dark' ? 'light' : 'dark';
        if (browser) {
          localStorage.setItem('theme', newTheme);
          document.documentElement.setAttribute('data-theme', newTheme);
        }
        return newTheme;
      });
    }
  };
};

export const theme = createThemeStore();
