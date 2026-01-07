import { writable } from 'svelte/store';

export const toast = writable({
  message: '',
  visible: false
});

let timeout;

export function showToast(message, duration = 2000) {
  toast.set({ message, visible: true });
  if (timeout) clearTimeout(timeout);
  timeout = setTimeout(() => {
    toast.set({ message: '', visible: false });
  }, duration);
}
