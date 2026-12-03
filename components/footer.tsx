export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mx-auto max-w-7xl px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
      <p>&copy; {currentYear} Winny Kameni · Ottawa, Canada</p>
      <p className="font-mono">Made with light, and a little code.</p>
    </footer>
  )
}
