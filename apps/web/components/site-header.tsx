'use client'

import { useState } from 'react'
import { Compass, Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'

import { Button, buttonVariants } from '@workspace/ui/components/button'

import { site } from '@/lib/site'

const links = [
  { href: '/#destinations', label: 'Destinations' },
  { href: '/#services', label: 'Services' },
  { href: '/#categories', label: 'Travel styles' },
  { href: '/#moments', label: 'Moments' },
  { href: '/#about', label: 'About' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Compass className="size-6 text-primary" aria-hidden="true" />
          {site.name}
        </Link>
        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? 'block' : 'hidden'} absolute inset-x-0 top-full border-b bg-background p-4 xl:static xl:block xl:border-0 xl:bg-transparent xl:p-0`}
        >
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground xl:flex-row xl:gap-5">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-1.5 text-sm font-medium md:flex"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {site.phone}
          </a>
          <Link href="/#contact" className={buttonVariants({ size: 'lg' })}>
            Get a quote
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
    </header>
  )
}
