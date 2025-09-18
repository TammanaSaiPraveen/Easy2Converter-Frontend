import * as React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '../lib/cn'
import { ConverterButton } from './ConverterButton'

const CarouselContext = React.createContext(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) throw new Error('useCarousel must be used within a <ConverterCarousel />')
  return context
}

export const ConverterCarousel = React.forwardRef(function ConverterCarousel(
  { orientation = 'horizontal', opts, setApi, plugins, className, children, ...props },
  ref
) {
  const [carouselRef, api] = useEmblaCarousel({ ...(opts || {}), axis: orientation === 'horizontal' ? 'x' : 'y' }, plugins)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((embla) => {
    if (!embla) return
    setCanScrollPrev(embla.canScrollPrev())
    setCanScrollNext(embla.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

  const handleKeyDown = React.useCallback((event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); scrollPrev() }
    else if (event.key === 'ArrowRight') { event.preventDefault(); scrollNext() }
  }, [scrollPrev, scrollNext])

  React.useEffect(() => { if (api && setApi) setApi(api) }, [api, setApi])
  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)
    return () => { api?.off('select', onSelect) }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider value={{ carouselRef, api, opts, orientation, scrollPrev, scrollNext, canScrollPrev, canScrollNext }}>
      <div ref={ref} onKeyDownCapture={handleKeyDown} className={cn('fc-carousel', className)} role="region" aria-roledescription="carousel" {...props}>
        {children}
      </div>
    </CarouselContext.Provider>
  )
})

export const ConverterCarouselContent = React.forwardRef(function ConverterCarouselContent({ className, ...props }, ref) {
  const { carouselRef, orientation } = useCarousel()
  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div ref={ref} className={cn('fc-carousel__track', orientation === 'horizontal' ? 'fc-carousel__track--x' : 'fc-carousel__track--y', className)} {...props} />
    </div>
  )
})

export const ConverterCarouselItem = React.forwardRef(function ConverterCarouselItem({ className, ...props }, ref) {
  const { orientation } = useCarousel()
  return (
    <div ref={ref} role="group" aria-roledescription="slide" className={cn('fc-carousel__item', orientation === 'horizontal' ? 'pl-4' : 'pt-4', className)} {...props} />
  )
})

export const ConverterCarouselPrevious = React.forwardRef(function ConverterCarouselPrevious({ className, variant = 'outline', size = 'icon', ...props }, ref) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()
  return (
    <ConverterButton ref={ref} variant={variant} size={size} className={cn('fc-carousel__prev', orientation === 'horizontal' ? '' : 'fc-carousel__prev--y', className)} disabled={!canScrollPrev} onClick={scrollPrev} {...props}>
      <ArrowLeft className="h-4 w-4" />
      <span className="sr-only">Previous slide</span>
    </ConverterButton>
  )
})

export const ConverterCarouselNext = React.forwardRef(function ConverterCarouselNext({ className, variant = 'outline', size = 'icon', ...props }, ref) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()
  return (
    <ConverterButton ref={ref} variant={variant} size={size} className={cn('fc-carousel__next', orientation === 'horizontal' ? '' : 'fc-carousel__next--y', className)} disabled={!canScrollNext} onClick={scrollNext} {...props}>
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </ConverterButton>
  )
})


