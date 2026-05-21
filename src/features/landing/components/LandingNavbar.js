import { Logo } from '../../../shared/components/Logo.js'
import { Button } from '../../../shared/components/Button.js'

/* Public top navigation bar for the landing page. */
export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Logo />
        <nav className="hidden gap-8 text-sm font-medium text-gray-600 sm:flex">
          <a href="#plans" className="hover:text-ink">Plans</a>
          <a href="#features" className="hover:text-ink">Features</a>
          <a href="#about" className="hover:text-ink">About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button to="/login" variant="ghost" size="sm">Sign in</Button>
          <Button to="/register" size="sm">Get started</Button>
        </div>
      </div>
    </header>
  )
}
