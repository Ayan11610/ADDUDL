// Show a toast (ntf-Toasts) from a signed-in page: useToast()('Changes saved').
import { useContext } from 'react';
import { ToastContext } from '../components/ui/toastContext.js';

export default function useToast() {
  return useContext(ToastContext);
}
