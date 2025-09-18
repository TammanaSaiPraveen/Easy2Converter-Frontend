import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { Slot } from '@radix-ui/react-slot'
import { FormProvider, Controller, useFormContext } from 'react-hook-form'
import { cn } from '../lib/cn'

export const ConverterForm = FormProvider

const FormFieldContext = React.createContext({ name: '' })
const FormItemContext = React.createContext({ id: '' })

export function ConverterFormField(props) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  )
}

export function useConverterFormField() {
  const fieldContext = React.useContext(FormFieldContext)
  const itemContext = React.useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()
  const fieldState = getFieldState(fieldContext.name, formState)
  if (!fieldContext) throw new Error('useConverterFormField should be used within <ConverterFormField>')
  const { id } = itemContext
  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

export const ConverterFormItem = React.forwardRef(function ConverterFormItem({ className, ...props }, ref) {
  const id = React.useId()
  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn('fc-form__item', className)} {...props} />
    </FormItemContext.Provider>
  )
})

export const ConverterFormLabel = React.forwardRef(function ConverterFormLabel({ className, ...props }, ref) {
  const { error, formItemId } = useConverterFormField()
  return <LabelPrimitive.Root ref={ref} htmlFor={formItemId} className={cn('fc-label', error ? 'fc-form__label--error' : '', className)} {...props} />
})

export const ConverterFormControl = React.forwardRef(function ConverterFormControl(props, ref) {
  const { error, formItemId, formDescriptionId, formMessageId } = useConverterFormField()
  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  )
})

export const ConverterFormDescription = React.forwardRef(function ConverterFormDescription({ className, ...props }, ref) {
  const { formDescriptionId } = useConverterFormField()
  return <p ref={ref} id={formDescriptionId} className={cn('fc-form__description', className)} {...props} />
})

export const ConverterFormMessage = React.forwardRef(function ConverterFormMessage({ className, children, ...props }, ref) {
  const { error, formMessageId } = useConverterFormField()
  const body = error ? String(error?.message) : children
  if (!body) return null
  return (
    <p ref={ref} id={formMessageId} className={cn('fc-form__message', className)} {...props}>{body}</p>
  )
})


