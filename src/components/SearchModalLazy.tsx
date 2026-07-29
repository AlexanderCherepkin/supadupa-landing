import { lazy, Suspense } from 'react'

const SearchModal = lazy(() => import('./SearchModal').then((m) => ({ default: m.SearchModal })))

export function SearchModalLazy({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Suspense fallback={null}>
      <SearchModal open={open} onClose={onClose} />
    </Suspense>
  )
}
