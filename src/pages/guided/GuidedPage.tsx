import { useApp } from '../../app/routing/useApp'
import { GuidedPreferences } from '../../features/preferences/components/GuidedPreferences'
import type { WizardStep } from '../../features/preferences/components/WizardProgress'

export function GuidedPage() {
  const { session, currentLocation, preferences, updatePreferences, completePreferences, navigate } = useApp()
  const step = currentLocation.step ?? 1
  const member = session === 'member'

  function moveStep(next: WizardStep) {
    navigate({ ...currentLocation, step: next, origin: currentLocation.origin })
  }

  function advance() {
    if (step < 6) {
      moveStep((step + 1) as WizardStep)
      return
    }
    completePreferences()
    if (member) {
      navigate({ route: 'loading', loadTarget: 'matches', searchZip: preferences.zipCode, origin: currentLocation.origin })
    } else {
      navigate({ route: 'account', accountMode: 'signup', accountPath: 'guided', searchZip: preferences.zipCode })
    }
  }

  return (
    <GuidedPreferences
      key={step}
      step={step}
      member={member}
      values={preferences}
      onChange={updatePreferences}
      onNext={advance}
      onBack={() => moveStep((step - 1) as WizardStep)}
      animate={step > 1}
    />
  )
}
