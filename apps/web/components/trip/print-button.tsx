'use client'

import { Download } from 'lucide-react'

import { Button } from '@workspace/ui/components/button'

export function PrintButton() {
  return (
    <Button
      type="button"
      variant="secondary"
      size="lg"
      onClick={() => window.print()}
    >
      <Download />
      Download PDF
    </Button>
  )
}
