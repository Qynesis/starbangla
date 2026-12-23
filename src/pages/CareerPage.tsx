import { Icon } from '../components/Icon'
import { PageHead } from '../components/PageHead'
import { Reveal } from '../components/Reveal'
import { jobs, site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export function CareerPage() {
  usePageTitle('Career')

  return (
    <>
      <PageHead title="Sell with us">
        Three sales roles are open. Apply with the form and our team will contact you.
      </PageHead>
      <section className="section">
        <div className="wrap">
          <div className="jobs">
            {jobs.map(({ title, text }, index) => (
              <Reveal as="details" key={title} order={index} open={index === 0}>
                <summary>
                  <h3>{title}</h3>
                  <Icon name="plus" />
                </summary>
                <p className="lead">{text}</p>
              </Reveal>
            ))}
          </div>
          <a
            className="btn orange"
            style={{ marginTop: 36 }}
            href={site.jobForm}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the application form
          </a>
        </div>
      </section>
    </>
  )
}
