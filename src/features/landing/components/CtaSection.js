import { ArrowRight } from 'lucide-react'
import { Button } from '../../../shared/components/Button.js'

/* Closing call-to-action band on the landing page. */
export function CtaSection() {
  return (
    <section id="about" className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-2xl bg-gray-900 px-8 py-14 text-center text-white">
          <h2 className="text-3xl font-bold tracking-tight">Ready to modernise your gym?</h2>
          <p className="mt-2 text-gray-400">
            Create a staff account and explore the full management dashboard.
          </p>
          <Button to="/register" variant="danger" size="lg" className="mt-6">
            Create staff account <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  )
}
