import {
  ABOUT_PROJECT,
  LEARNING_OUTCOMES,
  MODULE,
} from '../content/module';
import { FAQ_ITEMS } from '../content/faq';
import { usePageMeta } from '../hooks/usePageMeta';
import { AuthorCard } from '../components/content/AuthorCard';
import { FaqAccordion } from '../components/content/FaqAccordion';
import { Placeholder } from '../components/content/Placeholder';
import { PageHero } from '../components/layout/PageHero';

const OUTCOME_TONES: Record<string, string> = {
  'lo-1': 'blue',
  'lo-2': 'green',
  'lo-3': 'amber',
  'lo-4': 'violet',
};

export default function About() {
  usePageMeta({
    title: 'About this Module',
    description: MODULE.about,
  });

  return (
    <div className="page about">
      <PageHero
        eyebrow="Module Overview"
        title="About this Module"
        meta={`${MODULE.subject} · ${MODULE.quarter}`}
        lead={MODULE.about}
      />

      <section className="section" aria-labelledby="outcomes-heading">
        <h2 id="outcomes-heading" className="section-title">
          Module Learning Outcomes
        </h2>
        <p className="section-lead">
          By the end of this module, you should be able to:
        </p>
        <ol className="outcome-grid">
          {LEARNING_OUTCOMES.map((outcome) => (
            <li
              key={outcome.id}
              className="outcome-card"
              data-tone={OUTCOME_TONES[outcome.id]}
            >
              <span className="outcome-text">{outcome.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="section-title">
          Frequently Asked Questions (FAQs)
        </h2>
        <p className="section-lead">
          Quick answers to common questions about starting and completing the
          module.
        </p>
        <FaqAccordion items={FAQ_ITEMS} />
      </section>

      <section className="section" aria-labelledby="author-heading">
        <h2 id="author-heading" className="section-title">
          About the Author
        </h2>
        <AuthorCard />
      </section>

      <section className="section" aria-labelledby="about-project-heading">
        <h2 id="about-project-heading" className="section-title">
          About this Project
        </h2>
        {ABOUT_PROJECT ? (
          <div className="project-card">
            <div className="prose">
              {ABOUT_PROJECT.split('\n\n').map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        ) : (
          <Placeholder label="About this Project — placeholder">
            <p>
              This space is reserved for the project background. It has not been
              supplied, so no official statement is shown here.
            </p>
          </Placeholder>
        )}
      </section>
    </div>
  );
}
