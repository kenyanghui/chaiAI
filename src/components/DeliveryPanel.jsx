import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const MAX_BRANCH_ROWS = 6
const MAX_TRAINER_CARDS = 12
const MAX_TAGS = 3

const fadeUp = (i) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, delay: Math.min(i * 0.04, 0.4) },
})

export default function DeliveryPanel({ province, trainers, branches, onReset }) {
  const title = province ? `${province} · 认证讲师与分舵` : '全国总览'
  const shownBranches = (branches || []).slice(0, MAX_BRANCH_ROWS)
  const shownTrainers = (trainers || []).slice(0, MAX_TRAINER_CARDS)
  const restCount = Math.max((trainers || []).length - shownTrainers.length, 0)
  const isProvinceEmpty = !!province && (trainers || []).length === 0

  return (
    <section
      aria-label={title}
      className="apple-card rounded-2xl border border-black/[.06] shadow-[0_4px_16px_rgba(0,0,0,.06)] p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-black/90">{title}</h2>
        {province && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs text-black/60 hover:text-black transition-colors whitespace-nowrap"
          >
            ← 查看全国
          </button>
        )}
      </div>

      <section aria-label="当地分舵" className="mt-5">
        <h3 className="text-sm font-medium text-black/70">当地分舵</h3>
        {shownBranches.length === 0 ? (
          <p className="mt-3 text-sm text-black/50">该省暂无已成立分舵，可发起筹备</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {shownBranches.map((b, i) => (
              <motion.li
                key={b.name}
                {...fadeUp(i)}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="text-black/80">{b.name}</span>
                <span className="flex items-center gap-2">
                  <span className="rounded-full bg-black/[.04] px-2 py-0.5 text-[11px] text-black/60">
                    {b.count} 人
                  </span>
                  <span className="text-black/50 text-xs">
                    认证拆书家 {b.trainers} 位
                  </span>
                </span>
              </motion.li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="经认证拆书家（可支持就近交付）" className="mt-6">
        <h3 className="text-sm font-medium text-black/70">经认证拆书家（可支持就近交付）</h3>
        {isProvinceEmpty ? (
          <p className="mt-3 text-sm text-black/50">该省认证拆书家暂未录入，可在拆搭子名录联系就近分舵</p>
        ) : (
          <>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {shownTrainers.map((t, i) => (
                <motion.div
                  key={`${t.name}-${t.branch}`}
                  {...fadeUp(i)}
                  className="rounded-xl border border-black/[.06] bg-white px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-black/90">{t.name}</span>
                    <span className="text-[11px] text-black/50">{t.level}</span>
                  </div>
                  <div className="mt-1 text-xs text-black/60">
                    {t.branch} · {t.city}
                  </div>
                  {(t.tags || []).length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {t.tags.slice(0, MAX_TAGS).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-black/[.04] px-2 py-0.5 text-[11px] text-black/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
            {restCount > 0 && (
              <Link
                to="/chaibuddy/"
                className="mt-3 inline-block text-xs text-black/60 hover:text-black transition-colors"
              >
                还有 {restCount} 位，进拆搭子名录查看 →
              </Link>
            )}
          </>
        )}
      </section>

      <p className="mt-6 text-[11px] leading-relaxed text-black/50 border-t border-black/[.06] pt-4">
        认证口径：三级 / 二级拆书家（通过拆书帮官方过级）及名录中标注「培训讲师」的拆书家。AI 课程就近交付由当地分舵与认证讲师支持，具体排期以分舵公告为准。
      </p>
    </section>
  )
}
