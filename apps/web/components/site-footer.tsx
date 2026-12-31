import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t print:hidden">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 text-sm text-muted-foreground sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {site.name}. Trips, prices, reviews and
        contact details shown are sample data. Photos from Pixabay.
      </div>
    </footer>
  )
}
