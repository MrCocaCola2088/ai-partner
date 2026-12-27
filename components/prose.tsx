import type {ReactNode} from 'react';
import {Link} from '@/i18n/navigation';
import type {ContentSection} from '@/lib/content-types';

function pick(locale: string) {
  return locale === 'en' ? 'en' : 'es';
}

const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]+|https?:\/\/[^)\s]+)\)/g;

function renderLinkedText(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  const pattern = new RegExp(LINK_PATTERN);
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={`${href}-${match.index}`} className="text-cyan-200 underline" href={href}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a
          key={`${href}-${match.index}`}
          className="text-cyan-200 underline"
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>,
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

export function ProseParagraphs({locale, paragraphs}: {locale: string; paragraphs: Array<{es: string; en: string}>}) {
  const lang = pick(locale);
  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph) => (
        <p key={paragraph.es} className="text-base leading-8 text-slate-600 dark:text-slate-300">
          {renderLinkedText(paragraph[lang])}
        </p>
      ))}
    </div>
  );
}

export function ProseSections({locale, sections}: {locale: string; sections: ContentSection[]}) {
  const lang = pick(locale);
  return (
    <div className="mt-10 space-y-10">
      {sections.map((section) => (
        <section key={section.heading?.es ?? section.paragraphs[0]?.es}>
          {section.heading && (
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white md:text-3xl">{section.heading[lang]}</h2>
          )}
          <div className={section.heading ? 'mt-4' : ''}>
            <ProseParagraphs locale={locale} paragraphs={section.paragraphs} />
          </div>
        </section>
      ))}
    </div>
  );
}
