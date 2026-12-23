import { useEffect, useId, useRef, useState } from 'react'
import type { HTMLInputAutoCompleteAttribute, SubmitEvent } from 'react'
import { copyText, whatsAppLink } from '../../lib/contact'
import { firstProblem, required } from '../../lib/validation'
import type { Validator } from '../../lib/validation'

export interface FormField {
  /** Also the label in the finished message. */
  label: string
  name: string
  type?: 'text' | 'tel' | 'date' | 'textarea' | 'select'
  /** Makes the field required, and says what to enter when it is empty. */
  requiredMessage?: string
  validators?: readonly Validator[]
  options?: readonly string[]
  autoComplete?: HTMLInputAutoCompleteAttribute
  inputMode?: 'decimal' | 'numeric'
  /** Takes the full width of the form. */
  wide?: boolean
}

interface MessageFormProps {
  /** First line of the message, so the sales team knows what it is about. */
  subject: string
  fields: readonly FormField[]
  submitLabel: string
  hidden?: boolean
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

/** Checks the fields, then writes a message the visitor sends on WhatsApp. Nothing is stored. */
export function MessageForm({ subject, fields, submitLabel, hidden = false }: MessageFormProps) {
  const formId = useId()
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map(({ name, options }) => [name, options?.[0] ?? ''])),
  )
  const [problems, setProblems] = useState<Record<string, string | undefined>>({})
  const [message, setMessage] = useState<string>()
  const elements = useRef(new Map<string, FieldElement>())

  const problemWith = ({ requiredMessage, validators = [] }: FormField, value: string) =>
    firstProblem(value, requiredMessage ? [required(requiredMessage), ...validators] : validators)

  const change = (field: FormField, value: string) => {
    setValues((current) => ({ ...current, [field.name]: value }))
    // The prepared message no longer matches the form, so it has to be prepared again.
    setMessage(undefined)
    if (problems[field.name]) {
      setProblems((current) => ({ ...current, [field.name]: problemWith(field, value) }))
    }
  }

  const checkAfterTyping = (field: FormField) => {
    // Leaving an empty field isn't a mistake yet. Submitting the form checks for those.
    if (values[field.name].trim() === '') return
    setProblems((current) => ({
      ...current,
      [field.name]: problemWith(field, values[field.name]),
    }))
  }

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault()
    const found = Object.fromEntries(
      fields.map((field) => [field.name, problemWith(field, values[field.name])]),
    )
    setProblems(found)

    const firstInvalid = fields.find((field) => found[field.name] !== undefined)
    if (firstInvalid) {
      setMessage(undefined)
      elements.current.get(firstInvalid.name)?.focus()
      return
    }
    const lines = fields.flatMap(({ name, label }) => {
      const value = values[name].trim()
      return value ? [`${label}: ${value}`] : []
    })
    setMessage([subject, ...lines].join('\n'))
  }

  return (
    <div hidden={hidden}>
      <form className="form-grid" noValidate onSubmit={onSubmit}>
        {fields.map((field) => {
          const id = `${formId}-${field.name}`
          const problem = problems[field.name]
          const shared = {
            id,
            name: field.name,
            value: values[field.name],
            required: field.requiredMessage !== undefined,
            'aria-invalid': problem !== undefined,
            'aria-describedby': problem ? `${id}-problem` : undefined,
            onChange: (event: { target: FieldElement }) => change(field, event.target.value),
            onBlur: () => checkAfterTyping(field),
            ref: (element: FieldElement | null) => {
              if (!element) return
              elements.current.set(field.name, element)
              return () => {
                elements.current.delete(field.name)
              }
            },
          }
          return (
            <div key={field.name} className={field.wide ? 'field full' : 'field'}>
              <label htmlFor={id}>{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea {...shared} />
              ) : field.type === 'select' ? (
                <select {...shared}>
                  {field.options?.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  {...shared}
                  type={field.type ?? 'text'}
                  autoComplete={field.autoComplete}
                  inputMode={field.inputMode}
                />
              )}
              {problem && (
                <p className="problem" id={`${id}-problem`}>
                  {problem}
                </p>
              )}
            </div>
          )
        })}
        <div className="full">
          <button type="submit" className="btn orange">
            {submitLabel}
          </button>
        </div>
      </form>
      {message !== undefined && <ReadyMessage message={message} />}
    </div>
  )
}

type CopyState = 'idle' | 'copied' | 'blocked'

function ReadyMessage({ message }: { message: string }) {
  const box = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLPreElement>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')

  useEffect(() => box.current?.focus(), [])

  const copy = async () => {
    if (await copyText(message)) {
      setCopyState('copied')
      return
    }
    setCopyState('blocked')
    if (text.current) window.getSelection()?.selectAllChildren(text.current)
  }

  return (
    <div className="ready" tabIndex={-1} ref={box}>
      <h3>Ready to send</h3>
      <pre ref={text}>{message}</pre>
      <div className="row">
        <a className="btn" target="_blank" rel="noopener noreferrer" href={whatsAppLink(message)}>
          Send on WhatsApp
        </a>
        <button type="button" className="btn" onClick={() => void copy()}>
          {copyState === 'copied' ? 'Copied' : 'Copy text'}
        </button>
      </div>
      <p role="status">
        {copyState === 'blocked' &&
          'Your browser blocked copying. The text is selected, so you can copy it yourself.'}
      </p>
    </div>
  )
}
