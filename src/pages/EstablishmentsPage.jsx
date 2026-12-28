import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHelmet from '@/components/SEO/PageHelmet';
import { ESTABLISHMENTS_PAGE as page } from '@/data/publicPages';

const DemoLink = () => (
  <Link
    to="/contact"
    className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 px-8 text-base font-bold text-white shadow-lg shadow-violet-500/30 transition hover:brightness-110"
  >
    Demander une démonstration <ArrowRight className="h-5 w-5" aria-hidden="true" />
  </Link>
);

const EstablishmentsPage = () => (
  <div className="bg-slate-50 dark:bg-slate-950">
    <PageHelmet
      title={page.title}
      description={page.description}
      breadcrumbs={[{ name: 'Accueil', url: '/' }, { name: 'Établissements', url: page.path }]}
    />

    <section className="bg-gradient-to-br from-violet-50 via-pink-50 to-sky-100 px-5 py-14 text-center dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 md:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-black leading-tight tracking-tight text-[#0f1a3d] dark:text-white md:text-6xl">{page.h1}</h1>
        <p className="mx-auto mb-8 mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 md:text-xl">{page.intro}</p>
        <DemoLink />
        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
          Vous avez déjà un accès ?{' '}
          <Link to="/establishment/login" className="font-semibold text-indigo-700 underline dark:text-indigo-300">Se connecter</Link>
        </p>
      </div>
    </section>

    <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 md:space-y-24 md:py-24">
      {page.sections.map((section) => {
        const List = section.ordered ? 'ol' : 'ul';
        return (
          <section key={section.title} className={section.image ? 'grid items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12' : 'mx-auto max-w-3xl'}>
            <div>
              <h2 className="mb-5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-4xl">{section.title}</h2>
              <List className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-slate-700 dark:text-slate-300 md:text-lg">
                    {section.ordered
                      ? <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white">{i + 1}</span>
                      : <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-violet-600 dark:text-violet-400" aria-hidden="true" />}
                    <span>{item}</span>
                  </li>
                ))}
              </List>
            </div>
            {section.image && (
              <img
                src={section.image.src}
                alt={section.image.alt}
                width="1600"
                height="900"
                loading="lazy"
                className="h-auto w-full rounded-2xl border border-slate-200 shadow-xl shadow-violet-900/10 dark:border-slate-800"
              />
            )}
          </section>
        );
      })}

      <section className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-4xl">Questions fréquentes</h2>
        <dl className="space-y-6">
          {page.faq.map(({ question, answer }) => (
            <div key={question}>
              <dt className="text-lg font-bold text-slate-900 dark:text-white">{question}</dt>
              <dd className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">{answer}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 text-center"><DemoLink /></div>
      </section>
    </div>
  </div>
);

export default EstablishmentsPage;
