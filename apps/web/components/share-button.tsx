'use client'

import { useState } from 'react'
import { Check, Share2 } from 'lucide-react'

import { Button } from '@workspace/ui/components/button'

/** Uses the system share sheet where there is one, else copies the link. */
export function ShareButton({
  path,
  title,
  label,
  className,
}: {
  path: string
  title: string
  label?: string
  className?: string
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function share() {
    const url = new URL(path, window.location.origin).href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch (error) {
      // Closing the share sheet is not a failure.
      if (error instanceof DOMException && error.name === 'AbortError') return
      setStatus('failed')
    }
    setTimeout(() => setStatus('idle'), 2000)
  }

  const message =
    status === 'copied'
      ? 'Link copied'
      : status === 'failed'
        ? 'Could not share'
        : ''

  return (
    <Button
      type="button"
      variant="secondary"
      size={label ? 'lg' : 'icon-sm'}
      onClick={share}
      aria-label={label ? undefined : `Share ${title}`}
      title={message || 'Share'}
      className={className}
    >
      {status === 'copied' ? <Check /> : <Share2 />}
      {label && (message || label)}
      <span role="status" className="sr-only">
        {message}
      </span>
    </Button>
  )
}
