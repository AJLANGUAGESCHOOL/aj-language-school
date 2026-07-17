import { useTranslation } from 'react-i18next'
import ScrollReveal from './ScrollReveal'

export default function About() {
  const { t } = useTranslation()

  const formats = ['private', 'semi', 'small', 'big']

  return (
    <section id="about" className="py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] text-coral font-medium mb-8">
            {t('nav.about')}
          </p>
        </ScrollReveal>

        {/* Large pull-quote style heading */}
        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-snug text-navy max-w-4xl mb-16">
            {t('about.p1')}
          </h2>
        </ScrollReveal>

        {/* Body text in a narrower column */}
        <div className="max-w-3xl mb-24">
          <ScrollReveal delay={0.2}>
            <p className="text-base lg:text-lg text-navy/50 leading-relaxed">
              {t('about.p3')}
            </p>
          </ScrollReveal>
        </div>

        {/* Class formats */}
        <ScrollReveal delay={0.2}>
          <div className="border border-warm-gray-dark rounded-2xl p-8 lg:p-12">
            <p className="font-serif text-2xl lg:text-3xl text-navy mb-8">
              {t('formats.sessions')}
            </p>
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-5">
              {formats.map((f) => (
                <div
                  key={f}
                  className="flex items-baseline justify-between gap-4 border-b border-warm-gray-dark pb-4"
                >
                  <span className="text-sm lg:text-base font-semibold text-navy">
                    {t(`formats.${f}.label`)}
                  </span>
                  <span className="text-sm text-navy/50 text-right">
                    {t(`formats.${f}.value`)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
