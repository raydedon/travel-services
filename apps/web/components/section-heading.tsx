export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-bold text-balance">
        {title}
      </h2>
      {children && (
        <p className="mt-3 text-pretty text-muted-foreground">{children}</p>
      )}
    </div>
  )
}
