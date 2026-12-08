import { useId, useState } from 'react';
import type { FaqItem } from '../../content/faq';
import { Icon } from '../ui/Icon';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId().replace(/:/g, '');

  return (
    <div className="faq-accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const triggerId = `${baseId}-trigger-${index}`;

        return (
          <div
            className={`faq-item${isOpen ? ' is-open' : ''}`}
            key={item.question}
          >
            <h3 className="faq-heading">
              <button
                type="button"
                id={triggerId}
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="faq-question">{item.question}</span>
                <span className="faq-chevron" aria-hidden="true">
                  <Icon name="chevron-down" size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="faq-panel"
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
