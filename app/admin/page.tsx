import VoltixApp from '@/components/voltix-app'
import { getAdminSession } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const session = await getAdminSession()
  return <VoltixApp initialAuthenticated={Boolean(session)} initialUsername={session?.username ?? ''} />
}
