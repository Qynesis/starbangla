import { useState } from 'react'
import { MessageForm } from '../components/forms/MessageForm'
import type { FormField } from '../components/forms/MessageForm'
import { PageHead } from '../components/PageHead'
import { usePageTitle } from '../hooks/usePageTitle'
import { notInFuture, phoneNumber, positiveAmount } from '../lib/validation'

const searchFields: readonly FormField[] = [
  {
    name: 'name',
    label: 'Your name',
    autoComplete: 'name',
    requiredMessage: 'Enter your name.',
  },
  {
    name: 'phone',
    label: 'Mobile number',
    type: 'tel',
    autoComplete: 'tel',
    requiredMessage: 'Enter your mobile number.',
    validators: [phoneNumber],
  },
  {
    name: 'product',
    label: 'Product name',
    wide: true,
    requiredMessage: 'Enter the product you are looking for.',
  },
  { name: 'quantity', label: 'Quantity' },
  {
    name: 'price',
    label: 'Expected price per piece (৳)',
    inputMode: 'decimal',
    validators: [positiveAmount],
  },
  { name: 'size', label: 'Size, weight or colour' },
  { name: 'country', label: 'Country of manufacture' },
  { name: 'description', label: 'Description', type: 'textarea', wide: true },
]

const returnFields: readonly FormField[] = [
  {
    name: 'name',
    label: 'Your name or company',
    autoComplete: 'name',
    requiredMessage: 'Enter your name or company.',
  },
  {
    name: 'phone',
    label: 'WhatsApp number',
    type: 'tel',
    autoComplete: 'tel',
    requiredMessage: 'Enter your WhatsApp number.',
    validators: [phoneNumber],
  },
  {
    name: 'invoice',
    label: 'Invoice or order number',
    requiredMessage: 'Enter the invoice or order number.',
  },
  { name: 'delivered', label: 'Delivery date', type: 'date', validators: [notInFuture] },
  {
    name: 'product',
    label: 'Product and quantity',
    requiredMessage: 'Enter the product and how many.',
  },
  {
    name: 'problem',
    label: 'What went wrong',
    type: 'select',
    options: [
      'Damaged item',
      'Wrong item sent',
      'Wrong delivery',
      'Quality problem',
      'Wrong size, colour or design',
    ],
  },
  {
    name: 'wish',
    label: 'What you would like',
    type: 'select',
    options: ['Replacement', 'Refund or return', 'Service and repair'],
  },
  {
    name: 'packaging',
    label: 'Packaging',
    type: 'select',
    options: ['Intact', 'Opened', 'Damaged'],
  },
  { name: 'details', label: 'Details', type: 'textarea', wide: true },
]

const tabs = [
  {
    id: 'find',
    name: 'Find a product',
    subject: 'Product search request',
    fields: searchFields,
    submitLabel: 'Prepare my search request',
    tipTitle: 'Reply within 72 hours',
    tip: 'Our sales team contacts you after checking price and supply. The more exact the size and quantity, the faster the answer.',
  },
  {
    id: 'return',
    name: 'Return or replace',
    subject: 'Return or replacement request',
    fields: returnFields,
    submitLabel: 'Prepare my return request',
    tipTitle: 'Keep the packaging',
    tip: 'Have your invoice number ready, and send photos of the item and its box in the same WhatsApp chat.',
  },
] as const

export function SearchingReturnPage() {
  usePageTitle('Searching & Return')
  const [active, setActive] = useState(0)
  const { tipTitle, tip } = tabs[active]

  return (
    <>
      <PageHead title="Searching & Return">
        Ask us to find a product we don’t list, or tell us about an order that needs replacing.
      </PageHead>
      <section className="section">
        <div className="wrap split-layout">
          <div>
            <div className="segmented" role="group" aria-label="Form">
              {tabs.map(({ id, name }, index) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  {name}
                </button>
              ))}
            </div>
            {/* Both forms stay in the page, so switching tabs doesn't lose what was typed. */}
            {tabs.map(({ id, subject, fields, submitLabel }, index) => (
              <MessageForm
                key={id}
                subject={subject}
                fields={fields}
                submitLabel={submitLabel}
                hidden={index !== active}
              />
            ))}
          </div>
          <aside>
            <h3>{tipTitle}</h3>
            <p className="mute" style={{ marginTop: 10 }}>
              {tip}
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
