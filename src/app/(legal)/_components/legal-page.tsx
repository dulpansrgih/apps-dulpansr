export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalPageProps {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <article>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
        App Dulpansr · Informasi legal
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Terakhir diperbarui: {updated}
      </p>
      <p className="mt-8 max-w-3xl text-base leading-7 text-slate-700 dark:text-slate-300">
        {intro}
      </p>

      <div className="mt-10 space-y-8">
        {sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2 className="text-lg font-semibold tracking-tight">{heading}</h2>
            <div className="mt-2 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
