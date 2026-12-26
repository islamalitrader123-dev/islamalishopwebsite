import type { ReactNode } from 'react'
import { StorefrontShell } from '@/components/storefront-context'

export default function PublicStoreLayout({ children }: { children: ReactNode }) {
  return <StorefrontShell>{children}</StorefrontShell>
}
