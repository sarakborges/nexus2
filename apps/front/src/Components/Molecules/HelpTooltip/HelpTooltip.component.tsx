import { useId } from 'react'
import { FiHelpCircle } from 'react-icons/fi'

import { Button } from '@/DesignSystem'

import './HelpTooltip.style.scss'

export type HelpTooltipProps = {
  label: string
  content: string
}

export function HelpTooltip({ label, content }: HelpTooltipProps) {
  const tooltipId = useId()

  return (
    <span className="help-tooltip">
      <Button
        className="help-tooltip__trigger"
        variation="icon-transparent"
        size="dense"
        type="button"
        aria-label={label}
        aria-describedby={tooltipId}
      >
        <FiHelpCircle aria-hidden="true" />
      </Button>
      <span className="help-tooltip__bubble" id={tooltipId} role="tooltip">
        {content}
      </span>
    </span>
  )
}
