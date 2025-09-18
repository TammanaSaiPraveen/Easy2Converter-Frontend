import React from 'react'
import { useToast } from '../hooks/use-toast'
import {
  ConverterToastProvider,
  ConverterToastViewport,
  ConverterToastRoot,
  ConverterToastTitle,
  ConverterToastDescription,
  ConverterToastClose,
} from './ConverterToast.jsx'

export default function Toaster() {
  const { toasts } = useToast()

  return (
    <ConverterToastProvider>
      {toasts.map(({ id, title, description, action, ...props }) => (
        <ConverterToastRoot key={id} {...props}>
          <div>
            {title && <ConverterToastTitle>{title}</ConverterToastTitle>}
            {description && (
              <ConverterToastDescription>{description}</ConverterToastDescription>
            )}
          </div>
          {action}
          <ConverterToastClose />
        </ConverterToastRoot>
      ))}
      <ConverterToastViewport />
    </ConverterToastProvider>
  )
}


