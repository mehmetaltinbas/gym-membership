import { Pencil, Trash2, Users } from 'lucide-react'
import { Badge } from '../../../shared/components/Badge.js'
import { Button } from '../../../shared/components/Button.js'
import { EmptyState } from '../../../shared/components/EmptyState.js'
import { initials } from '../../../shared/utils/initials.util.js'
import { formatDate } from '../../../shared/utils/format-date.util.js'
import { MEMBER_STATUSES } from '../constants/member-statuses.constant.js'

const badgeFor = (status) =>
  MEMBER_STATUSES.find((s) => s.value === status)?.badge || 'muted'

/* Data table listing gym members. */
export function MembersTable({ members, plans, onDelete }) {
  const planName = (id) => plans.find((p) => p.id === id)?.name || '—'

  if (members.length === 0) {
    return <EmptyState icon={Users} message="No members match your filters." />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
            <th className="px-4 py-3 font-semibold">Member</th>
            <th className="px-4 py-3 font-semibold">Phone</th>
            <th className="px-4 py-3 font-semibold">Plan</th>
            <th className="px-4 py-3 font-semibold">Join Date</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 text-right font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id} className="border-b border-line last:border-0 hover:bg-gray-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">
                    {initials(member.firstName, member.lastName)}
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      {member.firstName} {member.lastName}
                    </div>
                    <div className="text-xs text-muted">{member.email}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3 text-gray-600">{member.phone}</td>
              <td className="px-4 py-3 text-gray-600">{planName(member.planId)}</td>
              <td className="px-4 py-3 text-gray-600">{formatDate(member.joinDate)}</td>
              <td className="px-4 py-3">
                <Badge variant={badgeFor(member.status)}>{member.status}</Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Button
                    to={`/members/${member.id}/edit`}
                    variant="secondary" size="sm" aria-label="Edit member"
                  >
                    <Pencil size={14} />
                  </Button>
                  <Button
                    variant="danger" size="sm" aria-label="Delete member"
                    onClick={() => onDelete(member)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
