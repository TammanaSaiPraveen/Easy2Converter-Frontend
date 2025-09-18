import * as React from 'react'
import * as Recharts from 'recharts'
import { cn } from '../lib/cn'

const THEMES = { light: '', dark: '.dark' }

export function ConverterChartContainer({ id, className, children, config, ...props }, ref) {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`
  return (
    <ChartContext.Provider value={{ config }}>
      <div data-chart={chartId} ref={ref} className={cn('fc-chart', className)} {...props}>
        <ConverterChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>{children}</Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

const ChartContext = React.createContext(null)
function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error('useChart must be used within a <ConverterChartContainer />')
  return context
}

export function ConverterChartStyle({ id, config }) {
  const colorConfig = Object.entries(config || {}).filter(([_, c]) => c.theme || c.color)
  if (!colorConfig.length) return null
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
  .map(([key, itemConfig]) => {
    const color = (itemConfig.theme && itemConfig.theme[theme]) || itemConfig.color
    return color ? `  --color-${key}: ${color};` : null
  })
  .filter(Boolean)
  .join('\n')}
}
`)
          .join('\n'),
      }}
    />
  )
}

export const ConverterChartTooltip = Recharts.Tooltip

export const ConverterChartTooltipContent = React.forwardRef(function ConverterChartTooltipContent(
  { active, payload, className, indicator = 'dot', hideLabel = false, hideIndicator = false, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey, ...divProps },
  ref
) {
  const { config } = useChart()
  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) return null
    const [item] = payload
    const key = `${labelKey || item.dataKey || item.name || 'value'}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value = !labelKey && typeof label === 'string' ? config?.[label]?.label || label : itemConfig?.label
    if (labelFormatter) return <div className={cn('font-medium', labelClassName)}>{labelFormatter(value, payload)}</div>
    if (!value) return null
    return <div className={cn('font-medium', labelClassName)}>{value}</div>
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey])

  if (!active || !payload?.length) return null
  const nestLabel = payload.length === 1 && indicator !== 'dot'

  return (
    <div ref={ref} className={cn('fc-chart__tooltip', className)} {...divProps}>
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload.map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || 'value'}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)
          const indicatorColor = color || item.payload?.fill || item.color

          return (
            <div key={item.dataKey || index} className={cn('fc-chart__tooltip-row', indicator === 'dot' ? 'items-center' : '')}>
              {formatter && item?.value !== undefined && item.name ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <>
                  {!hideIndicator && (
                    <div
                      className={cn('fc-chart__tooltip-indicator', {
                        'fc-chart__tooltip-indicator--dot': indicator === 'dot',
                        'fc-chart__tooltip-indicator--line': indicator === 'line',
                        'fc-chart__tooltip-indicator--dashed': indicator === 'dashed',
                      })}
                      style={{ backgroundColor: indicatorColor, borderColor: indicatorColor }}
                    />
                  )}
                  <div className={cn('fc-chart__tooltip-entry', nestLabel ? 'items-end' : 'items-center')}>
                    <div className="grid gap-1.5">{nestLabel ? tooltipLabel : null}<span className="text-muted-foreground">{itemConfig?.label || item.name}</span></div>
                    {item.value && <span className="font-mono font-medium tabular-nums text-foreground">{Number(item.value).toLocaleString()}</span>}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
})

export const ConverterChartLegend = Recharts.Legend

export const ConverterChartLegendContent = React.forwardRef(function ConverterChartLegendContent(
  { className, hideIcon = false, payload, verticalAlign = 'bottom', nameKey, ...props },
  ref
) {
  const { config } = useChart()
  if (!payload?.length) return null
  return (
    <div ref={ref} className={cn('fc-chart__legend', verticalAlign === 'top' ? 'pb-3' : 'pt-3', className)} {...props}>
      {payload.map((item, idx) => {
        const key = `${nameKey || item.dataKey || 'value'}`
        const itemConfig = getPayloadConfigFromPayload(config, item, key)
        return (
          <div key={idx} className="fc-chart__legend-item">
            {!hideIcon ? <div className="fc-chart__legend-swatch" style={{ backgroundColor: item.color }} /> : null}
            {itemConfig?.label}
          </div>
        )
      })}
    </div>
  )
})

function getPayloadConfigFromPayload(config, payload, key) {
  if (typeof payload !== 'object' || payload === null) return undefined
  const inner = 'payload' in payload && typeof payload.payload === 'object' && payload.payload !== null ? payload.payload : undefined
  let configLabelKey = key
  if (key in payload && typeof payload[key] === 'string') configLabelKey = payload[key]
  else if (inner && key in inner && typeof inner[key] === 'string') configLabelKey = inner[key]
  return config && (configLabelKey in config ? config[configLabelKey] : config[key])
}


