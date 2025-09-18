import React from 'react'
import { ConverterSelect, ConverterSelectContent, ConverterSelectItem, ConverterSelectTrigger, ConverterSelectValue } from './ConverterSelect'
import { FileText, Image, FileSpreadsheet, Presentation } from 'lucide-react'

export const conversionTypes = [
  { id: 'word-to-pdf', from: 'word', to: 'pdf', label: 'Word → PDF', icon: <FileText className="h-4 w-4" /> },
  { id: 'pdf-to-word', from: 'pdf', to: 'word', label: 'PDF → Word', icon: <FileText className="h-4 w-4" /> },
  { id: 'excel-to-pdf', from: 'excel', to: 'pdf', label: 'Excel → PDF', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { id: 'pdf-to-excel', from: 'pdf', to: 'excel', label: 'PDF → Excel', icon: <FileSpreadsheet className="h-4 w-4" /> },
  { id: 'powerpoint-to-pdf', from: 'powerpoint', to: 'pdf', label: 'PowerPoint → PDF', icon: <Presentation className="h-4 w-4" /> },
  { id: 'pdf-to-powerpoint', from: 'pdf', to: 'powerpoint', label: 'PDF → PowerPoint', icon: <Presentation className="h-4 w-4" /> },
  { id: 'jpg-to-pdf', from: 'image', to: 'pdf', label: 'Image → PDF', icon: <Image className="h-4 w-4" /> },
  { id: 'pdf-to-jpg', from: 'pdf', to: 'image', label: 'PDF → Image', icon: <Image className="h-4 w-4" /> },
  { id: 'merge-pdf', from: 'pdf', to: 'pdf', label: 'Merge PDF', icon: <FileText className="h-4 w-4" /> },
  { id: 'compress-pdf', from: 'pdf', to: 'pdf', label: 'Compress PDF', icon: <FileText className="h-4 w-4" /> },
]

export default function ConversionTypeSelector({ value, onChange, className }) {
  return (
    <div className={className}>
      <label className="fc-label fc-mb-2">Conversion Type</label>
      <ConverterSelect value={value} onValueChange={onChange}>
        <ConverterSelectTrigger className="fc-card">
          <ConverterSelectValue placeholder="Select conversion type" />
        </ConverterSelectTrigger>
        <ConverterSelectContent className="fc-card">
          {conversionTypes.map((type) => (
            <ConverterSelectItem key={type.id} value={type.id}>
              <div className="flex items-center gap-2">
                {type.icon}
                <span>{type.label}</span>
              </div>
            </ConverterSelectItem>
          ))}
        </ConverterSelectContent>
      </ConverterSelect>
    </div>
  )
}


