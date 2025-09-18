import { Toaster as Sonner, toast as sonnerToast } from 'sonner'

export function ConverterToaster(props) {
  return <Sonner className="fc-toaster" toastOptions={{ classNames: { toast: 'fc-toast', description: 'fc-toast__description', actionButton: 'fc-toast__action', cancelButton: 'fc-toast__cancel' } }} {...props} />
}

export const converterToast = sonnerToast


