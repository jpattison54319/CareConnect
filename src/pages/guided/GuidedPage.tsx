import { useApp } from '../../app/routing/useApp'
import { GuidedPreferences } from '../../features/preferences/components/GuidedPreferences'
import type { WizardStep } from '../../features/preferences/components/WizardProgress'
import { isValidTravelZipCode } from '../../features/preferences/data/preferences'

export function GuidedPage() {
  const { session, currentLocation, preferences, hasPreferences, updatePreferences, resetPreferences, completePreferences, navigate, goBack } = useApp()
  const step = currentLocation.step ?? 1
  const member = session === 'member'
  const editing = member ? currentLocation.preferenceEdit : undefined
  const firstStep = editing === 'priorities' && hasPreferences ? 6 : 1
  const lastStep = editing === 'care' && hasPreferences ? 5 : 6

  function moveStep(next: WizardStep) {
    navigate({ ...currentLocation, step: next, origin: currentLocation.origin })
  }

  function cancel() {
    resetPreferences()
    goBack()
  }

  function advance() {
    if (step < lastStep) {
      moveStep((step + 1) as WizardStep)
      return
    }
    if (editing !== 'priorities') {
      if (!preferences.careKinds.length || !isValidTravelZipCode(preferences.zipCode)) {
        moveStep(1)
        return
      }
      if (preferences.children.some(({ month, year }) => !month || !year)) {
        moveStep(3)
        return
      }
    }
    completePreferences()
    if (editing) {
      navigate(currentLocation.origin ?? 'settings', { replace: true })
    } else if (member) {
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
      onBack={() => {
        if (step === firstStep) {
          goBack()
        } else {
          goBack({ ...currentLocation, step: (step - 1) as WizardStep })
        }
      }}
      onCancel={editing && step === firstStep ? cancel : undefined}
      nextLabel={editing && step === lastStep ? 'Save changes' : undefined}
      animate={step > firstStep}
    />
  )
}
