import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import ProgramCard from './ProgramCard'

const categories = ['all', 'english', 'spanish', 'translation']

const programConfig = [
  { id: 'general', group: 'english', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'academic', group: 'english', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'professional', group: 'english', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'talking', group: 'english', hasLevels: false, hasFormats: true, hasDuration: true },
  { id: 'corporate', group: 'english', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'culture', group: 'english', hasLevels: false, hasFormats: true, hasDuration: true },
  { id: 'spGeneral', group: 'spanish', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'spAcademic', group: 'spanish', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'spCertification', group: 'spanish', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'spProfessional', group: 'spanish', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'spConversation', group: 'spanish', hasLevels: false, hasFormats: true, hasDuration: true },
  { id: 'spCorporate', group: 'spanish', hasLevels: false, hasFormats: true, hasDuration: true },
  { id: 'spCulture', group: 'spanish', hasLevels: true, hasFormats: true, hasDuration: true },
  { id: 'translation', group: 'translation', hasLevels: false, hasFormats: false, hasDuration: false },
]

export default function Programs() {
  const { t } = useTranslation()
  const [active, setActive] = useState('all')

  const programs = programConfig.map((cfg) => ({
    id: cfg.id,
    group: cfg.group,
    name: t(`programs.${cfg.id}.name`),
    desc: t(`programs.${cfg.id}.desc`),
    hasFormats: cfg.hasFormats,
    duration: cfg.hasDuration ? t(`programs.${cfg.id}.duration`) : null,
    levels: cfg.hasLevels ? t(`programs.${cfg.id}.levels`, { returnObjects: true }) : [],
    translationItems:
      cfg.id === 'translation'
        ? t('programs.translation.translationItems', { returnObjects: true })
        : null,
    interpretingItems:
      cfg.id === 'translation'
        ? t('programs.translation.interpretingItems', { returnObjects: true })
        : null,
  }))

  const categoryLabels = {
    all: t('programs.tabs.all'),
    english: t('programs.tabs.english'),
    spanish: t('programs.tabs.spanish'),
    translation: t('programs.tabs.translation'),
  }

  const filtered = active === 'all' ? programs : programs.filter((p) => p.group === active)

  return (
    <section id="programs" className="py-28 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-xs uppercase tracking-[0.2em] text-coral font-medium mb-8">
            {t('nav.programs')}
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-navy max-w-2xl">
              {t('programs.title')}
            </h2>
          </div>
        </ScrollReveal>

        {/* Underline-based filter tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-1 mb-14 border-b border-warm-gray-dark">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors duration-300 cursor-pointer ${
                  active === cat
                    ? 'text-coral'
                    : 'text-navy/30 hover:text-navy/60'
                }`}
              >
                {categoryLabels[cat]}
                {active === cat && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-coral"
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
