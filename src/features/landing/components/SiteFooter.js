import { Link } from 'react-router-dom'
import { Logo } from '../../../shared/components/Logo.js'

/* Dark site footer for the landing page. */
export function SiteFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 border-b border-gray-800 pb-8 sm:grid-cols-4">
          <div>
            <div className="text-white">
              <Logo />
            </div>
            <p className="mt-3 text-sm">
              A gym membership management system built as a frontend prototype for the
              SEN418 course mini project.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Product</h4>
            <div className="mt-3 space-y-2 text-sm">
              <a href="#plans" className="block hover:text-white">Plans</a>
              <a href="#features" className="block hover:text-white">Features</a>
              <Link to="/login" className="block hover:text-white">Staff portal</Link>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Company</h4>
            <div className="mt-3 space-y-2 text-sm">
              <a href="#about" className="block hover:text-white">About</a>
              <a href="#about" className="block hover:text-white">Contact</a>
              <a href="#about" className="block hover:text-white">Careers</a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Visit us</h4>
            <div className="mt-3 space-y-2 text-sm">
              <p>120 Riverside Avenue</p>
              <p>Mon–Sun · 06:00–23:00</p>
              <p>hello@gym.example</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2 pt-6 text-sm text-gray-500">
          <span>© 2026 Gym Membership System. All rights reserved.</span>
          <span>SEN418 — Business Application Design and Development</span>
        </div>
      </div>
    </footer>
  )
}
