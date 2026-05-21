import { TextField } from '../../../shared/components/TextField.js'
import { SelectField } from '../../../shared/components/SelectField.js'
import { GENDER_OPTIONS } from '../constants/gender-options.constant.js'
import { MEMBER_STATUSES } from '../constants/member-statuses.constant.js'

/* The grid of input fields used by the member form. */
export function MemberFormFields({ form, errors, update, plans }) {
  return (
    <div className="grid gap-x-4 sm:grid-cols-2">
      <TextField
        label="First name" required name="firstName" placeholder="Jamie"
        value={form.firstName} onChange={update('firstName')} error={errors.firstName}
        className="mb-4"
      />
      <TextField
        label="Last name" required name="lastName" placeholder="Rivera"
        value={form.lastName} onChange={update('lastName')} error={errors.lastName}
        className="mb-4"
      />
      <TextField
        label="Email address" required type="email" name="email" placeholder="jamie@email.com"
        value={form.email} onChange={update('email')} error={errors.email}
        className="mb-4"
      />
      <TextField
        label="Phone number" required name="phone" placeholder="+1 415 000 0000"
        value={form.phone} onChange={update('phone')} error={errors.phone}
        className="mb-4"
      />
      <SelectField
        label="Gender" name="gender" value={form.gender} onChange={update('gender')}
        className="mb-4"
      >
        {GENDER_OPTIONS.map((g) => <option key={g}>{g}</option>)}
      </SelectField>
      <TextField
        label="Join date" required type="date" name="joinDate"
        value={form.joinDate} onChange={update('joinDate')} error={errors.joinDate}
        className="mb-4"
      />
      <SelectField
        label="Membership plan" name="planId" value={form.planId} onChange={update('planId')}
        className="mb-4"
      >
        {plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </SelectField>
      <SelectField
        label="Membership status" name="status" value={form.status} onChange={update('status')}
        className="mb-4"
      >
        {MEMBER_STATUSES.map((s) => <option key={s.value}>{s.value}</option>)}
      </SelectField>
      <TextField
        label="Emergency contact" name="emergencyContact" placeholder="Contact name"
        value={form.emergencyContact} onChange={update('emergencyContact')}
        className="mb-4"
      />
      <TextField
        label="Emergency phone" name="emergencyPhone" placeholder="+1 415 000 0000"
        value={form.emergencyPhone} onChange={update('emergencyPhone')}
        className="mb-4"
      />
      <div className="mb-4 sm:col-span-2">
        <label htmlFor="notes" className="mb-1.5 block text-sm font-semibold text-ink">
          Notes
        </label>
        <textarea
          id="notes" name="notes" value={form.notes} onChange={update('notes')}
          placeholder="Health notes, goals or other remarks (optional)"
          className="min-h-[88px] w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-gray-400"
        />
      </div>
    </div>
  )
}
