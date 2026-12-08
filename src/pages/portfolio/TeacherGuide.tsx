import { Link } from 'react-router-dom';
import { TEACHER_GUIDE } from '../../content/portfolio';
import type { GuideBlock, GuideStep } from '../../content/portfolio';
import { usePageMeta } from '../../hooks/usePageMeta';

function ArrowLeft() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

function StepList({ steps }: { steps: GuideStep[] }) {
  return (
    <ol className="pf-guide-steps">
      {steps.map((step, index) => (
        <li className="pf-guide-step" key={step.title}>
          <h3 className="pf-guide-step-title">
            <span className="pf-guide-step-label">Step {index + 1}</span>
            <span>{step.title}</span>
          </h3>
          <p>{step.body}</p>
          {step.bullets ? (
            <ul className="pf-guide-list pf-guide-step-bullets">
              {step.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

function GuideBlockView({ block }: { block: GuideBlock }) {
  if (block.type === 'paragraph') {
    return <p>{block.text}</p>;
  }

  if (block.type === 'steps') {
    return <StepList steps={block.items} />;
  }

  if (block.ordered) {
    return (
      <ol className="pf-guide-list">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="pf-guide-list">
      {block.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function TeacherGuide() {
  usePageMeta({
    title: TEACHER_GUIDE.title,
    description: TEACHER_GUIDE.description,
    siteTitle: 'Andrea Gabrielle Tenorio',
  });

  return (
    <div className="pf-page pf-guide-page">
      <header className="pf-guide-hero">
        <div className="pf-guide-hero-inner">
          <p className="pf-guide-kicker">Teacher Resource · Portfolio</p>
          <h1 className="pf-guide-title" data-page-heading tabIndex={-1}>
            {TEACHER_GUIDE.title}
          </h1>
          <p className="pf-guide-subtitle">{TEACHER_GUIDE.moduleTitle}</p>
          <p className="pf-guide-lead">{TEACHER_GUIDE.description}</p>
          <p className="pf-guide-meta">
            <span>Grade 12 · UCSP</span>
            <span>Online self-learning module</span>
          </p>
          <Link className="pf-button pf-button-secondary" to="/portfolio">
            <ArrowLeft /> Back to portfolio
          </Link>
        </div>
      </header>

      <div className="pf-guide-layout">
        <nav className="pf-guide-toc" aria-label="Guide contents">
          <p className="pf-meta-label">Contents</p>
          <ol>
            {TEACHER_GUIDE.sections.map((section) => (
              <li key={section.id}>
                <Link to={`/portfolio/guide#guide-${section.id}`}>
                  <span aria-hidden="true">{section.number}</span>
                  {section.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <article className="pf-guide-body">
          {TEACHER_GUIDE.sections.map((section) => (
            <section
              className="pf-guide-section"
              id={`guide-${section.id}`}
              key={section.id}
              aria-labelledby={`guide-${section.id}-title`}
            >
              <div className="pf-guide-section-head">
                <span className="pf-guide-number" aria-hidden="true">
                  {section.number}
                </span>
                <h2
                  className="pf-guide-section-title"
                  id={`guide-${section.id}-title`}
                >
                  {section.title}
                </h2>
              </div>
              {section.blocks.map((block, index) => (
                <GuideBlockView
                  block={block}
                  key={`${section.id}-${index}`}
                />
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
