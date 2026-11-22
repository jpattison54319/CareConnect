import { useApp } from '../../app/routing/useApp'
import { GuidedPreferences } from '../../features/preferences/components/GuidedPreferences'
import type { WizardStep } from '../../features/preferences/components/WizardProgress'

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
    completePreferences()
    if (editing) {
      goBack()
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
      onBack={() => moveStep((step - 1) as WizardStep)}
      onCancel={editing && step === firstStep ? cancel : undefined}
      nextLabel={editing && step === lastStep ? 'Save changes' : undefined}
      animate={step > firstStep}
    />
  )
}
