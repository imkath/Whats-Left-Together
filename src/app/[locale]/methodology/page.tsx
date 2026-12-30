'use client';

import { ArrowLeft, Database, ShieldWarning, Book2, DocumentText } from '@solar-icons/react';
import { useTranslations, useLocale } from 'next-intl';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ScrollReveal from '@/components/ScrollReveal';

export default function MethodologyPage() {
  const t = useTranslations('methodologyPage');
  const tNav = useTranslations('nav');
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <header className="bg-neutral-50 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="container-custom py-6">
          <Breadcrumb
            items={[{ label: tNav('methodology'), href: `/${locale}/methodology` }]}
            locale={locale}
            siteUrl="https://whatslefttogether.com"
          />
          <a
            href={`/${locale}`}
            className="text-accent-600 hover:text-accent-700 dark:text-accent-400 dark:hover:text-accent-300 text-sm mb-2 inline-flex items-center gap-2 font-medium transition-colors"
          >
            <ArrowLeft size={16} />
            {t('backToCalculator')}
          </a>
          <h1 className="text-4xl font-extrabold mt-2">{t('title')}</h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-2">{t('subtitle')}</p>
          <div className="w-12 h-1 bg-presence mt-4 rounded-full" />
        </div>
      </header>

      <div className="container-custom py-12 max-w-4xl">
        {/* Abstract */}
        <ScrollReveal>
          <div className="card mb-8">
            <p
              className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.raw('abstract') }}
            />
          </div>
        </ScrollReveal>

        {/* 1. What we calculate */}
        <ScrollReveal delay={100}>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('section1.title')}</h2>
            <div className="card">
              <p
                className="text-neutral-700 dark:text-neutral-300 mb-3"
                dangerouslySetInnerHTML={{ __html: t.raw('section1.mainText') }}
              />
              <p className="text-neutral-700 dark:text-neutral-300">{t('section1.description')}</p>
            </div>
          </section>
        </ScrollReveal>

        {/* 2. Data sources */}
        <ScrollReveal delay={200}>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('section2.title')}</h2>

            <div className="space-y-4">
              {/* Main source */}
              <div className="card border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-neutral-800">
                <div className="mb-3 flex items-start gap-3">
                  <div className="mt-1 text-primary-700 dark:text-primary-400">
                    <Database size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-primary-900 dark:text-primary-300">
                      {t('section2.mainSource.title')}
                    </h3>
                    <p className="text-sm text-primary-700 dark:text-primary-400 mt-1 font-medium">
                      {t('section2.mainSource.subtitle')}
                    </p>
                  </div>
                </div>

                <div className="text-neutral-700 dark:text-neutral-300 space-y-2 text-sm">
                  <p>
                    <strong>{t('section2.mainSource.provides')}</strong>
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>{t('section2.mainSource.item1')}</li>
                    <li dangerouslySetInnerHTML={{ __html: t.raw('section2.mainSource.item2') }} />
                    <li>{t('section2.mainSource.item3')}</li>
                    <li>{t('section2.mainSource.item4')}</li>
                  </ul>

                  <p className="mt-3">
                    <strong>{t('section2.mainSource.organization')}</strong>{' '}
                    {t('section2.mainSource.organizationValue')}
                  </p>
                  <p>
                    <strong>{t('section2.mainSource.update')}</strong>{' '}
                    {t('section2.mainSource.updateValue')}
                  </p>

                  <a
                    href="https://population.un.org/wpp/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-primary-700 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                  >
                    {t('section2.mainSource.viewSource')}
                  </a>
                </div>
              </div>

              {/* Validation sources */}
              <div className="card">
                <h4 className="font-semibold mb-3">{t('section2.validationSources.title')}</h4>

                <div className="space-y-3 text-sm">
                  <div className="border-l-2 border-primary-500 dark:border-primary-400 pl-3">
                    <div className="text-neutral-700 dark:text-neutral-300">
                      <strong>{t('section2.validationSources.who.name')}</strong> -{' '}
                      {t('section2.validationSources.who.description')}
                      <br />
                      <a
                        href="https://www.who.int/data/gho"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                      >
                        www.who.int/data/gho
                      </a>
                    </div>
                  </div>

                  <div className="border-l-2 border-primary-500 dark:border-primary-400 pl-3">
                    <div className="text-neutral-700 dark:text-neutral-300">
                      <strong>{t('section2.validationSources.hmd.name')}</strong> -{' '}
                      {t('section2.validationSources.hmd.description')}
                      <br />
                      <a
                        href="https://www.mortality.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                      >
                        www.mortality.org
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 3. Assumptions */}
        <ScrollReveal delay={300}>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('section3.title')}</h2>

            <div className="card">
              <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
                <li className="flex gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">→</span>
                  <div>
                    <strong>{t('section3.assumption1.title')}</strong>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {t('section3.assumption1.description')}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">→</span>
                  <div>
                    <strong>{t('section3.assumption2.title')}</strong>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {t('section3.assumption2.description')}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <span className="text-primary-600 dark:text-primary-400 font-bold">→</span>
                  <div>
                    <strong>{t('section3.assumption3.title')}</strong>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {t('section3.assumption3.description')}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </section>
        </ScrollReveal>

        {/* 4. What this tool does NOT do */}
        <ScrollReveal delay={400}>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">
              {t('section4.title').split('.')[0]}.{' '}
              <ShieldWarning
                size={28}
                className="text-presence inline-block align-middle"
                aria-hidden="true"
              />{' '}
              {t('section4.title').split('. ').slice(1).join('. ')}
            </h2>

            <div className="card border-l-4 border-l-presence">
              <ul className="space-y-2 text-neutral-800 dark:text-neutral-200 list-disc list-inside">
                <li>
                  <strong>{t('section4.item1')}</strong>
                </li>
                <li>
                  <strong>{t('section4.item2')}</strong>
                </li>
                <li>
                  <strong>{t('section4.item3')}</strong>
                </li>
                <li>
                  <strong>{t('section4.item4')}</strong>
                </li>
              </ul>
            </div>
          </section>
        </ScrollReveal>

        {/* 5. Why showing this number is useful */}
        <ScrollReveal delay={500}>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">
              {t('section5.title').split('.')[0]}.{' '}
              <Book2
                size={28}
                className="text-primary-700 dark:text-primary-400 inline-block align-middle"
                aria-hidden="true"
              />{' '}
              {t('section5.title').split('. ').slice(1).join('. ')}
            </h2>

            <div className="card border-primary-300 dark:border-primary-700">
              <h3 className="text-xl font-semibold mb-4">{t('section5.foundationTitle')}</h3>

              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p
                  className="text-neutral-700 dark:text-neutral-300"
                  dangerouslySetInnerHTML={{ __html: t.raw('section5.paragraph1') }}
                />

                <p
                  className="text-neutral-700 dark:text-neutral-300 mt-3"
                  dangerouslySetInnerHTML={{ __html: t.raw('section5.paragraph2') }}
                />

                <div className="bg-neutral-100 dark:bg-neutral-700 border-l-4 border-primary-500 dark:border-primary-400 p-4 mt-4 rounded">
                  <p className="text-sm font-medium mb-2">{t('section5.referenceTitle')}</p>
                  <p
                    className="text-sm text-neutral-700 dark:text-neutral-300"
                    dangerouslySetInnerHTML={{ __html: t.raw('section5.referenceText') }}
                  />
                  <a
                    href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8599276/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-[#a8a8a4] dark:hover:text-primary-300 text-sm font-medium mt-2 inline-block"
                  >
                    {t('section5.readArticle')}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Time use context */}
        <ScrollReveal>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('timeUse.title')}</h2>

            <div className="card">
              <p
                className="text-neutral-700 dark:text-neutral-300 mb-4"
                dangerouslySetInnerHTML={{ __html: t.raw('timeUse.intro') }}
              />

              <ul className="space-y-2 text-neutral-700 dark:text-neutral-300 ml-6 list-disc">
                <li>{t('timeUse.item1')}</li>
                <li>{t('timeUse.item2')}</li>
                <li>{t('timeUse.item3')}</li>
              </ul>

              <p
                className="text-neutral-700 dark:text-neutral-300 mt-4"
                dangerouslySetInnerHTML={{ __html: t.raw('timeUse.conclusion') }}
              />

              <div className="mt-4 p-4 bg-warm-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 rounded-lg">
                <p
                  className="text-sm text-neutral-700 dark:text-neutral-300"
                  dangerouslySetInnerHTML={{ __html: t.raw('timeUse.whyNotImplemented') }}
                />
              </div>

              <a
                href="https://ourworldindata.org/time-use"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
              >
                {t('timeUse.viewData')}
              </a>
            </div>
          </section>
        </ScrollReveal>

        {/* Mathematical model */}
        <ScrollReveal>
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('mathModel.title')}</h2>

            <div className="card">
              {/* Notation section */}
              <div className="mb-6 p-4 bg-neutral-100 dark:bg-neutral-700 rounded-lg">
                <h3
                  className="text-sm font-semibold mb-3 text-neutral-800 dark:text-neutral-200"
                  dangerouslySetInnerHTML={{ __html: t.raw('mathModel.notation.title') }}
                />
                <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                  {(t.raw('mathModel.notation.items') as string[]).map(
                    (item: string, i: number) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                    )
                  )}
                </ul>
              </div>

              <h3 className="text-lg font-semibold mb-4">{t('mathModel.stepByStep')}</h3>

              <div className="space-y-6 text-neutral-700 dark:text-neutral-300">
                {/* Step 1 */}
                <div className="border-l-4 border-primary-500 dark:border-primary-400 pl-4">
                  <strong
                    className="text-base"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step1.title') }}
                  />
                  <p
                    className="mt-2 text-sm"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step1.description') }}
                  />
                  <div className="mt-3 p-3 bg-neutral-50 dark:bg-neutral-700 rounded font-mono text-center text-lg">
                    <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step1.formula') }} />
                  </div>
                  <p
                    className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 italic"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step1.note') }}
                  />
                </div>

                {/* Step 2 */}
                <div className="border-l-4 border-primary-500 dark:border-primary-400 pl-4">
                  <strong className="text-base">{t('mathModel.step2.title')}</strong>
                  <p
                    className="mt-2 text-sm"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step2.description') }}
                  />
                  <div className="mt-3 p-3 bg-neutral-50 dark:bg-neutral-700 rounded font-mono text-center text-lg">
                    <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step2.formula') }} />
                  </div>
                  <p
                    className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 italic"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step2.note') }}
                  />
                </div>

                {/* Step 3 */}
                <div className="border-l-4 border-primary-500 dark:border-primary-400 pl-4">
                  <strong className="text-base">{t('mathModel.step3.title')}</strong>
                  <p
                    className="mt-2 text-sm"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step3.description') }}
                  />
                  <div className="mt-3 p-3 bg-neutral-50 dark:bg-neutral-700 rounded font-mono text-center text-lg">
                    <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step3.formula') }} />
                  </div>
                  <p
                    className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 italic"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step3.note') }}
                  />
                </div>

                {/* Step 4 */}
                <div className="border-l-4 border-primary-500 dark:border-primary-400 pl-4">
                  <strong className="text-base">{t('mathModel.step4.title')}</strong>
                  <p
                    className="mt-2 text-sm"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step4.description') }}
                  />
                  <div className="mt-3 p-3 bg-primary-50 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-800 rounded font-mono text-center text-lg">
                    <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step4.formula') }} />
                  </div>
                  <p
                    className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 italic"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step4.note') }}
                  />
                </div>

                {/* Step 5 */}
                <div className="border-l-4 border-neutral-400 dark:border-neutral-600 pl-4">
                  <strong className="text-base">{t('mathModel.step5.title')}</strong>
                  <p
                    className="mt-2 text-sm"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step5.description') }}
                  />
                  <div className="mt-3 p-3 bg-neutral-50 dark:bg-neutral-700 rounded font-mono text-center text-lg">
                    <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step5.formula') }} />
                  </div>
                  <p
                    className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 italic"
                    dangerouslySetInnerHTML={{ __html: t.raw('mathModel.step5.note') }}
                  />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  <strong>{t('mathModel.reference')}</strong>{' '}
                  <span dangerouslySetInnerHTML={{ __html: t.raw('mathModel.referenceText') }} />
                </p>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Complete references */}
        <ScrollReveal>
          <section id="fuentes" className="mb-12 scroll-mt-24">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <DocumentText
                size={28}
                className="text-primary-700 dark:text-primary-400"
                aria-hidden="true"
              />{' '}
              {t('references.title')}
            </h2>

            <div className="card">
              <h3 className="font-semibold mb-3">{t('references.demographicData')}</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-neutral-700 dark:text-neutral-300 mb-6">
                <li>
                  <span dangerouslySetInnerHTML={{ __html: t.raw('references.ref1') }} />{' '}
                  <a
                    href="https://population.un.org/wpp/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    https://population.un.org/wpp/
                  </a>
                </li>
                <li>
                  <span dangerouslySetInnerHTML={{ __html: t.raw('references.ref2') }} />{' '}
                  <a
                    href="https://www.who.int/data/gho"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    https://www.who.int/data/gho
                  </a>
                </li>
                <li>
                  {t('references.ref3')}{' '}
                  <a
                    href="https://www.mortality.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    www.mortality.org
                  </a>
                </li>
              </ol>

              <h3 className="font-semibold mb-3">{t('references.timeUse')}</h3>
              <ol
                className="list-decimal list-inside space-y-2 text-sm text-neutral-700 dark:text-neutral-300 mb-6"
                start={4}
              >
                <li>
                  <span dangerouslySetInnerHTML={{ __html: t.raw('references.ref4') }} />{' '}
                  <a
                    href="https://ourworldindata.org/time-use"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    https://ourworldindata.org/time-use
                  </a>
                </li>
                <li>
                  <span dangerouslySetInnerHTML={{ __html: t.raw('references.ref5') }} />{' '}
                  <a
                    href="https://www.bls.gov/tus/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    https://www.bls.gov/tus/
                  </a>
                </li>
              </ol>

              <h3 className="font-semibold mb-3">{t('references.theoreticalFramework')}</h3>
              <ol
                className="list-decimal list-inside space-y-2 text-sm text-neutral-700 dark:text-neutral-300"
                start={6}
              >
                <li>
                  <span dangerouslySetInnerHTML={{ __html: t.raw('references.ref6') }} />{' '}
                  <a
                    href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8599276/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline underline-offset-4"
                  >
                    https://doi.org/10.1093/geront/gnab116
                  </a>
                </li>
                <li dangerouslySetInnerHTML={{ __html: t.raw('references.ref7') }} />
              </ol>
            </div>
          </section>
        </ScrollReveal>

        {/* Final CTA */}
        <ScrollReveal>
          <div className="text-center py-8">
            <a href={`/${locale}`} className="btn-primary inline-flex items-center gap-2">
              <ArrowLeft size={18} />
              {t('backToCalculator')}
            </a>
          </div>
        </ScrollReveal>
      </div>

      <Footer />
    </div>
  );
}
