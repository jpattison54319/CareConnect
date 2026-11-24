import { useState } from 'react'
import type { RouteLocation } from '../../app/routing/route-types'
import { routeHref } from '../../app/routing/browser-location'
import { useApp } from '../../app/routing/useApp'
import {
  getProviderById,
  providers,
  toProviderProfileData,
} from '../../features/programs/data/providers'
import { ProviderProfileLayout } from '../../features/programs/components/profile/ProviderProfileLayout'
import { AddToBoard } from '../../features/programs/components/tracking/AddToBoard'
import {
  isProviderSaved,
  removeSavedProviderId,
  saveProviderId,
} from '../../features/programs/data/saved-providers-storage'

export function ProfilePage() {
  const { session, user, currentLocation, navigate, goBack, openOverlay } = useApp()
  const isExpandedRoute = currentLocation.route === 'expanded-reviews'

  const provider =
    getProviderById(currentLocation.providerId || 'primrose') ?? providers[0]
  const profileData = toProviderProfileData(provider)

  const [saved, setSaved] = useState(() => isProviderSaved(provider.id, user?.email))

  const handleSave = () => {
    saveProviderId(provider.id, user?.email)
    setSaved(true)
  }

  const handleRemove = () => {
    removeSavedProviderId(provider.id, user?.email)
    setSaved(false)
  }

  const isMember = session === 'member'

  const origin = currentLocation.origin?.route
  const back: RouteLocation = currentLocation.origin ?? (isExpandedRoute
    ? { route: 'provider-profile', providerId: provider.id }
    : { route: 'results' })
  const backLabel = isExpandedRoute ? 'Back to provider' : origin === 'board' ? 'Back to board'
    : origin === 'comparison' ? 'Back to comparison'
    : origin === 'matches' ? 'Back to matches' : 'Back to results'

  const handleReviewsExpanded = (_context: unknown, expanded: boolean) => {
    if (expanded && currentLocation.route !== 'expanded-reviews') {
      navigate({
        route: 'expanded-reviews',
        providerId: provider.id,
        origin: currentLocation,
      })
    } else if (!expanded && currentLocation.route === 'expanded-reviews') {
      goBack(back)
    }
  }

  return (
    <ProviderProfileLayout
      provider={profileData}
      session={isMember ? 'member' : 'guest'}
      backHref={routeHref(back)}
      backLabel={backLabel}
      onBack={() => goBack(back)}
      reviewsExpanded={isExpandedRoute}
      onReviewsExpanded={handleReviewsExpanded}
      onRequestInfo={() => {
        openOverlay('inquiry', provider.id)
      }}
      boardActions={
        <AddToBoard
          saved={saved}
          onAdd={handleSave}
          onRemove={handleRemove}
        />
      }
    />
  )
}
