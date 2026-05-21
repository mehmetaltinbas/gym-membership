import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Save, AlertCircle } from 'lucide-react'
import { PageHeader } from '../../../shared/components/PageHeader.js'
import { Button } from '../../../shared/components/Button.js'
import { EmptyState } from '../../../shared/components/EmptyState.js'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { MemberFormFields } from './MemberFormFields.js'
import { PlanSummaryCard } from './PlanSummaryCard.js'

const today = () => new Date().toISOString().slice(0, 10)

const EMPTY = {
  firstName: '', lastName: '', email: '', phone: '', gender: 'Male',
  planId: 1, joinDate: today(), status: 'Active',
  emergencyContact: '', emergencyPhone: '', notes: '',
}

/* Form page to register a new member or edit an existing one. */
export function MemberFormPage() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()
  const { plans, getMember, addMember, updateMember } = useGymData()

  const existing = editing ? getMember(id) : null
  const [form, setForm] = useState(() => (existing ? { ...EMPTY, ...existing } : EMPTY))
  const [errors, setErrors] = useState({})

  if (editing && !existing) {
    return (
      <div className="p-5 sm:p-7">
        <EmptyState icon={AlertCircle} message="That member could not be found.">
          <Button to="/members" variant="secondary" size="sm">Back to Members</Button>
        </EmptyState>
      </div>
    )
  }

  const update = (key) => (e) => {
    const value = key === 'planId' ? Number(e.target.value) : e.target.value
    setForm({ ...form, [key]: value })
    setErrors({ ...errors, [key]: undefined })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required.'
    if (!form.lastName.trim()) next.lastName = 'Last name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.phone.trim()) next.phone = 'Phone number is required.'
    if (!form.joinDate) next.joinDate = 'Join date is required.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    if (editing) await updateMember(existing.id, form)
    else await addMember(form)
    navigate('/members')
  }

  const selectedPlan = plans.find((p) => p.id === Number(form.planId))

  return (
    <div className="p-5 sm:p-7">
      <Link
        to="/members"
        className="mb-3 inline-flex items-center gap-1 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft size={15} /> Back to Members
      </Link>
      <PageHeader
        title={editing ? 'Edit Member' : 'Add Member'}
        subtitle={
          editing
            ? 'Update this member’s details and plan.'
            : 'Register a new gym member and assign a plan.'
        }
      />

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-line bg-surface p-5 lg:col-span-2">
            <h3 className="mb-4 font-bold text-ink">Member Details</h3>
            <MemberFormFields form={form} errors={errors} update={update} plans={plans} />
            <div className="flex justify-end gap-2 border-t border-line pt-4">
              <Button to="/members" variant="ghost">Cancel</Button>
              <Button type="submit">
                <Save size={16} /> {editing ? 'Save Changes' : 'Create Member'}
              </Button>
            </div>
          </div>
          <PlanSummaryCard plan={selectedPlan} />
        </div>
      </form>
    </div>
  )
}
