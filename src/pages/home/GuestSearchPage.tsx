import { useState } from 'react'
import { useApp } from '../../app/routing/useApp'
import { QuickSearchForm } from '../../features/search/components/entry/QuickSearchForm'

export function GuestSearchPage() {
  const { currentLocation, navigate } = useApp()
  const [zipCode, setZipCode] = useState(currentLocation.searchZip ?? '')
  const [radius, setRadius] = useState(currentLocation.radius ?? 1)

  return <QuickSearchForm
    variant="skip-signup"
    zipCode={zipCode}
    radius={radius}
    onZipCodeChange={setZipCode}
    onRadiusChange={setRadius}
    onSubmit={({ zipCode, radius }) => navigate({ route: 'map', searchZip: zipCode, radius, origin: null })}
  />
}
