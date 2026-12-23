import { sisterCompanies } from '../data/sisters'
import { Reveal } from './Reveal'

export function SisterCompanies({ label }: { label: string }) {
  return (
    <section className="sisters" aria-label={label}>
      {sisterCompanies.map((company, index) => (
        <Reveal
          as="a"
          key={company.url}
          order={index}
          href={company.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: company.background, color: company.ink }}
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            {company.logo}
          </svg>
          <h3>{company.name}</h3>
          <p>{company.text}</p>
          <u>Visit website</u>
        </Reveal>
      ))}
    </section>
  )
}
