import { useId } from 'react'

import type { TooltipProps } from './Tooltip.types'

import './Tooltip.style.scss'

export function Tooltip({ label, content, children }: TooltipProps) {
  const tooltipId = useId()

  return (
    <span className="tooltip">
      <button
        className="tooltip__trigger"
        type="button"
        aria-label={label}
        aria-describedby={tooltipId}
      >
        {children}
      </button>
      <span className="tooltip__bubble" id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  )
}
