import { useState } from 'react'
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
  const { session, currentLocation, navigate, goBack, openOverlay } = useApp()
  const isExpandedRoute = currentLocation.route === 'expanded-reviews'
  const [reviewsExpanded, setReviewsExpanded] = useState(isExpandedRoute)

  const provider =
    getProviderById(currentLocation.providerId || 'primrose') ?? providers[0]
  const profileData = toProviderProfileData(provider)

  const [saved, setSaved] = useState(() => isProviderSaved(provider.id))

  const handleSave = () => {
    saveProviderId(provider.id)
    setSaved(true)
  }

  const handleRemove = () => {
    removeSavedProviderId(provider.id)
    setSaved(false)
  }

  const isMember = session === 'member'

  const handleReviewsExpanded = (_context: unknown, expanded: boolean) => {
    setReviewsExpanded(expanded)
    if (expanded && currentLocation.route !== 'expanded-reviews') {
      navigate({
        route: 'expanded-reviews',
        providerId: provider.id,
        origin: currentLocation,
      })
    } else if (!expanded && currentLocation.route === 'expanded-reviews') {
      navigate({
        route: 'provider-profile',
        providerId: provider.id,
        origin: currentLocation.origin,
      })
    }
  }

  return (
    <ProviderProfileLayout
      provider={profileData}
      session={isMember ? 'member' : 'guest'}
      backHref="#back"
      backLabel={isMember ? 'Back to matches' : 'Back to results'}
      onBack={goBack}
      reviewsExpanded={reviewsExpanded || isExpandedRoute}
      onReviewsExpanded={handleReviewsExpanded}
      onRequestInfo={() => {
        openOverlay('inquiry', provider.id)
      }}
      boardActions={
        isMember ? (
          <AddToBoard
            saved={saved}
            onAdd={handleSave}
            onRemove={handleRemove}
          />
        ) : undefined
      }
    />
  )
}
