import * as React from 'react'
import { OTPInput, OTPInputContext } from 'input-otp'
import { Dot } from 'lucide-react'
import { cn } from '../lib/cn'

export const ConverterInputOTP = React.forwardRef(function ConverterInputOTP({ className, containerClassName, ...props }, ref) {
  return (
    <OTPInput ref={ref} containerClassName={cn('fc-otp', containerClassName)} className={cn('fc-otp__root', className)} {...props} />
  )
})

export const ConverterInputOTPGroup = React.forwardRef(function ConverterInputOTPGroup({ className, ...props }, ref) {
  return <div ref={ref} className={cn('fc-otp__group', className)} {...props} />
})

export const ConverterInputOTPSlot = React.forwardRef(function ConverterInputOTPSlot({ index, className, ...props }, ref) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext.slots[index]
  return (
    <div ref={ref} className={cn('fc-otp__slot', isActive ? 'fc-otp__slot--active' : '', className)} {...props}>
      {char}
      {hasFakeCaret && (
        <div className="fc-otp__caret-wrap"><div className="fc-otp__caret" /></div>
      )}
    </div>
  )
})

export const ConverterInputOTPSeparator = React.forwardRef(function ConverterInputOTPSeparator(props, ref) {
  return (
    <div ref={ref} role="separator" {...props}>
      <Dot />
    </div>
  )
})


