import { Dumbbell } from 'lucide-react'

/* App wordmark: a claret mark plus the "Gym Membership System" name. */
export function Logo({ size = 'md' }) {
  const lg = size === 'lg'
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid place-items-center rounded-lg bg-claret text-white ${
          lg ? 'h-10 w-10' : 'h-8 w-8'
        }`}
      >
        <Dumbbell size={lg ? 22 : 18} />
      </span>
      <span className={`font-bold leading-tight tracking-tight ${lg ? 'text-lg' : 'text-[15px]'}`}>
        Gym Membership System
      </span>
    </div>
  )
}
