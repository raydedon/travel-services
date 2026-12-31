import { MessageCircle } from 'lucide-react'
import Link from 'next/link'

export function FloatingContact() {
  return (
    <Link
      href="/#contact"
      aria-label="Contact us"
      className="fixed right-4 bottom-4 z-20 rounded-full bg-primary p-4 text-primary-foreground shadow-lg print:hidden"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </Link>
  )
}
