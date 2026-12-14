import { ContextBackLink } from '../../../../design-system/components/context-back-link/ContextBackLink'
import type { FormEvent } from 'react'
import { Button } from '../../../../design-system/components/button/Button'
import { SelectField, type SelectOption } from '../../../../design-system/components/select-field/SelectField'
import { Text } from '../../../../design-system/components/text/Text'
import { TextField } from '../../../../design-system/components/text-field/TextField'
import { ZipCodeField } from '../controls/ZipCodeField'
import styles from './SearchCriteriaForm.module.css'

export type CriteriaOverlayContext = 'guest' | 'member'
export type SearchCriteriaContext = CriteriaOverlayContext | 'archived'

export interface SearchCriteriaValues {
  zipCode: string
  distance: string
  childAge: string
  careStart: string
  careType: string
  schedule: string
  weeklyTuition: string
}

export type SearchCriteriaField = keyof SearchCriteriaValues
type ChoiceField = Exclude<SearchCriteriaField, 'zipCode' | 'weeklyTuition'>
export type SearchCriteriaOptions = Partial<Record<ChoiceField, readonly SelectOption[]>>

export interface SearchCriteriaFormProps<Context extends SearchCriteriaContext = SearchCriteriaContext> {
  context: Context
  values: SearchCriteriaValues
  options?: SearchCriteriaOptions
  onFieldChange: (field: SearchCriteriaField, value: string) => void
  onSubmit: (values: SearchCriteriaValues, context: Context) => void
  onBack: (context: Context) => void
  requiredFields?: readonly SearchCriteriaField[]
  fieldErrors?: Partial<Record<SearchCriteriaField, string>>
  submitError?: string
  noValidate?: boolean
  pending?: boolean
}

const choices = [
  { field: 'distance', label: 'Distance', placeholder: 'Select distance' },
  { field: 'childAge', label: "Child's age", placeholder: "Select child's age" },
  { field: 'careStart', label: 'Care start', placeholder: 'When do you need care?' },
  { field: 'careType', label: 'Care type', placeholder: 'Daycare center, nanny, etc.' },
  { field: 'schedule', label: 'Schedule', placeholder: 'Select schedule' },
] as const

export function SearchCriteriaForm<Context extends SearchCriteriaContext>({
  context,
  values,
  options,
  onFieldChange,
  onSubmit,
  onBack,
  requiredFields,
  fieldErrors,
  submitError,
  noValidate,
  pending,
}: SearchCriteriaFormProps<Context>) {
  const archived = context === 'archived'

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!pending) onSubmit(values, context)
  }

  return (
    <form
      className={styles.form}
      data-context={context}
      aria-label="Childcare search criteria"
      aria-busy={pending || undefined}
      noValidate={noValidate}
      onSubmit={submit}
    >
      <ZipCodeField
        appearance="input"
        name="zipCode"
        label={archived ? 'ZIP code' : 'Zip code'}
        value={values.zipCode}
        onValueChange={(value) => onFieldChange('zipCode', value)}
        description={fieldErrors?.zipCode}
        aria-invalid={fieldErrors?.zipCode ? true : undefined}
        required={requiredFields?.includes('zipCode')}
      />
      {choices.map(({ field, label, placeholder }) => {
        const displayLabel = archived && field === 'childAge' ? 'Child’s age' : label
        const fieldOptions = options?.[field]
        const error = fieldErrors?.[field]

        return fieldOptions && fieldOptions.length > 0 ? (
          <SelectField
            key={field}
            appearance={archived && field === 'careType' ? 'careType' : 'input'}
            name={field}
            label={displayLabel}
            placeholder={placeholder}
            options={fieldOptions}
            value={values[field]}
            onValueChange={(value) => onFieldChange(field, value)}
            required={requiredFields?.includes(field)}
            error={error}
          />
        ) : (
          <TextField
            key={field}
            name={field}
            label={displayLabel}
            placeholder={placeholder}
            value={values[field]}
            onChange={(event) => onFieldChange(field, event.target.value)}
            description={error}
            aria-invalid={error ? true : undefined}
            required={requiredFields?.includes(field)}
          />
        )
      })}
      <TextField
        fieldClassName={styles.wide}
        name="weeklyTuition"
        label="Maximum weekly tuition"
        placeholder="Enter max weekly budget"
        inputMode="decimal"
        pattern={'[$]?[0-9]+([.][0-9]{1,2})?'}
        title="Enter a weekly amount in dollars"
        value={values.weeklyTuition}
        onChange={(event) => onFieldChange('weeklyTuition', event.target.value)}
        description={fieldErrors?.weeklyTuition}
        aria-invalid={fieldErrors?.weeklyTuition ? true : undefined}
        required={requiredFields?.includes('weeklyTuition')}
      />
      {submitError && (
        <Text as="p" variant="body-s" role="alert" className={`${styles.wide} ${styles.error}`}>
          {submitError}
        </Text>
      )}
      <div className={styles.actions}>
        <ContextBackLink onClick={() => onBack(context)}>{archived ? 'Go back home' : 'Go back'}</ContextBackLink>
        <Button variant="primary" type="submit" disabled={pending}>Search</Button>
      </div>
    </form>
  )
}
