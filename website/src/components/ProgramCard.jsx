import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const formatKeys = ['private', 'semi', 'small', 'big']

export default function ProgramCard({ program, index }) {
  const { t } = useTranslation()

  const isTranslation = program.group === 'translation'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="rounded-2xl bg-warm-gray hover:bg-pink-50 transition-colors duration-400 p-8 lg:p-10 h-full flex flex-col">
        <div className="mb-6">
          <h3 className="text-xl lg:text-2xl font-serif text-navy mb-3">
            {program.name}
          </h3>
          <p className="text-sm text-navy/45 leading-relaxed">{program.desc}</p>
        </div>

        {/* Translation & Interpreting sub-lists */}
        {isTranslation ? (
          <div className="space-y-6 mb-6">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-coral mb-3">
                {t('programs.translationLabel')}
              </p>
              <div className="space-y-2.5">
                {program.translationItems.map((item, i) => (
                  <div key={i} className="text-sm text-navy/70">{item}</div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-coral mb-3">
                {t('programs.interpretingLabel')}
              </p>
              <div className="space-y-2.5">
                {program.interpretingItems.map((item, i) => (
                  <div key={i} className="text-sm text-navy/70">{item}</div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          program.levels &&
          program.levels.length > 0 && (
            <>
              <div className="h-px bg-pink-200/60 mb-6" />
              <div className="space-y-2.5 mb-6">
                {program.levels.map((level, i) => (
                  <div key={i} className="text-sm text-navy/70">{level}</div>
                ))}
              </div>
            </>
          )
        )}

        {/* Class formats */}
        {program.hasFormats && (
          <>
            <div className="h-px bg-pink-200/60 mb-6" />
            <div className="space-y-2.5 mb-6">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                <Clock size={14} className="text-coral" /> {t('formats.sessions')}
              </p>
              {formatKeys.map((f) => (
                <p key={f} className="text-sm text-navy/60">
                  <span className="font-medium text-navy/80">{t(`formats.${f}.label`)}:</span>{' '}
                  {t(`formats.${f}.value`)}
                </p>
              ))}
            </div>
          </>
        )}

        <div className="mt-auto">
          <div className="h-px bg-pink-200/60 mb-6" />

          <p className="text-sm font-medium text-coral text-center">
            {t('programs.contactForPricing')}
          </p>

          {program.duration && (
            <>
              <div className="h-px bg-pink-200/60 my-6" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-navy/35">{t('programs.duration')}</span>
                <span className="font-medium text-navy text-right">{program.duration}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}
