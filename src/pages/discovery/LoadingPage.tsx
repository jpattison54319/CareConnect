import { useEffect } from 'react'
import { useApp } from '../../app/routing/useApp'
import { LoadingResults } from '../../features/programs/components/results/LoadingResults'

export function LoadingPage() {
  const { session, currentLocation, navigate } = useApp()
  const { loadTarget = 'results', criteria, origin, searchZip, radius } = currentLocation

  useEffect(() => {
    // The three authored loaders advance after two seconds (643:4389, 643:4666 and 643:4770).
    const timer = window.setTimeout(() => {
      navigate({ route: loadTarget, criteria, origin, searchZip, radius }, { replace: true })
    }, 2000)
    return () => window.clearTimeout(timer)
  }, [criteria, loadTarget, navigate, origin, searchZip, radius])

  return <LoadingResults variant={loadTarget === 'matches'
    ? 'member-matches'
    : session === 'member' ? 'member-search' : 'guest-search'} />
}
