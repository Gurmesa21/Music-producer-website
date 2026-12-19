import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem, Locale } from '../types/content';
import { t } from '../data/demoContent';

interface FaqAccordionProps {
  items: FaqItem[];
  locale: Locale;
}

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-[#f3f1ed] hover:text-[#e89d3c] transition-colors cursor-pointer"
            >
              <span>{t(item.question, locale)}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#9fa3b2] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#e89d3c]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-[#a4a8b6]"
            >
              {t(item.answer, locale)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
