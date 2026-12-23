import { MessageForm } from '../components/forms/MessageForm'
import type { FormField } from '../components/forms/MessageForm'
import { PageHead } from '../components/PageHead'
import { site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { emailLink, phoneLink } from '../lib/contact'
import { phoneNumber } from '../lib/validation'

const fields: readonly FormField[] = [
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
    name: 'message',
    label: 'Message',
    type: 'textarea',
    wide: true,
    requiredMessage: 'Write your message.',
  },
]

export function ContactPage() {
  usePageTitle('Contact us')

  return (
    <>
      <PageHead title="Contact us" background="var(--green)" ink="#04170f" strong>
        Message us on WhatsApp, call, or write to our Dhaka office.
      </PageHead>
      <section className="section">
        <div className="wrap split-layout" id="contact">
          <MessageForm
            subject="Message from the website"
            fields={fields}
            submitLabel="Prepare my message"
          />
          <aside>
            <div>
              <span className="mute">Phone and WhatsApp</span>
              <b>
                <a href={phoneLink}>{site.phone.display}</a>
              </b>
            </div>
            <div>
              <span className="mute">Email</span>
              <b>
                <a href={emailLink}>{site.email}</a>
              </b>
            </div>
            <div>
              <span className="mute">Office</span>
              <b>{site.address}</b>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
