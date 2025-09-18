import * as React from 'react'
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels'
import { GripVertical } from 'lucide-react'
import { cn } from '../lib/cn'

export function ConverterResizablePanelGroup({ className, ...props }) {
  return <PanelGroup className={cn('fc-resizable__group', className)} {...props} />
}

export const ConverterResizablePanel = Panel

export function ConverterResizableHandle({ withHandle, className, ...props }) {
  return (
    <PanelResizeHandle className={cn('fc-resizable__handle', className)} {...props}>
      {withHandle && (
        <div className="fc-resizable__handle-grip">
          <GripVertical className="h-2.5 w-2.5" />
        </div>
      )}
    </PanelResizeHandle>
  )
}


