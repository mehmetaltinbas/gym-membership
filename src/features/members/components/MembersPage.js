import { UserPlus } from 'lucide-react'
import { PageHeader } from '../../../shared/components/PageHeader.js'
import { Button } from '../../../shared/components/Button.js'
import { SearchInput } from '../../../shared/components/SearchInput.js'
import { useGymData } from '../../../shared/hooks/use-gym-data.hook.js'
import { useMemberFilters } from '../hooks/use-member-filters.hook.js'
import { MEMBER_STATUSES } from '../constants/member-statuses.constant.js'
import { MembersTable } from './MembersTable.js'

const SELECT_CLASS = 'h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink'

/* Members data-display page with search and filters. */
export function MembersPage() {
  const { members, plans, deleteMember } = useGymData()
  const { query, setQuery, status, setStatus, planId, setPlanId, filtered } =
    useMemberFilters(members)

  const handleDelete = (member) => {
    if (window.confirm(`Remove ${member.firstName} ${member.lastName} from the member list?`)) {
      deleteMember(member.id)
    }
  }

  return (
    <div className="p-5 sm:p-7">
      <PageHeader title="Members" subtitle="Manage gym memberships, plans and account status.">
        <Button to="/members/new">
          <UserPlus size={17} /> Add Member
        </Button>
      </PageHeader>

      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email…"
            className="min-w-52 flex-1"
          />
          <select className={SELECT_CLASS} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All statuses</option>
            {MEMBER_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.value}</option>
            ))}
          </select>
          <select className={SELECT_CLASS} value={planId} onChange={(e) => setPlanId(e.target.value)}>
            <option value="All">All plans</option>
            {plans.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <p className="mt-3 text-xs text-muted">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of{' '}
          {members.length} members
        </p>

        <div className="mt-3">
          <MembersTable members={filtered} plans={plans} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  )
}
