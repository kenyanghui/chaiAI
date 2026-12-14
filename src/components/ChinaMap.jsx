import { useEffect, useMemo, useState } from 'react'

const LEVELS = ['#d6e6ff', '#a8ccf7', '#7fb3ef', '#3f8ee6', '#0071e3']
const EMPTY = '#f2f2f5'
const HOVER = '#004bbd'

const SHORT = {
  北京市: '北京', 天津市: '天津', 河北省: '河北', 山西省: '山西', 内蒙古自治区: '内蒙古',
  辽宁省: '辽宁', 吉林省: '吉林', 黑龙江省: '黑龙江', 上海市: '上海', 江苏省: '江苏',
  浙江省: '浙江', 安徽省: '安徽', 福建省: '福建', 江西省: '江西', 山东省: '山东',
  河南省: '河南', 湖北省: '湖北', 湖南省: '湖南', 广东省: '广东', 广西壮族自治区: '广西',
  海南省: '海南', 重庆市: '重庆', 四川省: '四川', 贵州省: '贵州', 云南省: '云南',
  西藏自治区: '西藏', 陕西省: '陕西', 甘肃省: '甘肃', 青海省: '青海', 宁夏回族自治区: '宁夏',
  新疆维吾尔自治区: '新疆', 台湾省: '台湾', 香港特别行政区: '香港', 澳门特别行政区: '澳门',
}

const LABEL_OFFSET = {
  河北: [0, 12], 北京: [-4, -6], 天津: [8, 4], 上海: [10, -4], 香港: [14, 6], 澳门: [-10, 10],
  江苏: [0, 4], 浙江: [4, -2], 宁夏: [0, -2], 海南: [0, 0], 台湾: [0, 0], 甘肃: [16, 0],
  广东: [0, 10], 广西: [0, 4], 安徽: [0, 0], 河南: [0, 0], 山东: [6, -4], 辽宁: [10, -2],
}

function levelColor(value, max) {
  if (!value || value <= 0 || max <= 0) return EMPTY
  const idx = Math.min(4, Math.floor((value / max) * 5))
  return LEVELS[idx]
}

function bboxOf(d) {
  const nums = d.match(/-?\d+(\.\d+)?/g)
  if (!nums) return null
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = +nums[i], y = +nums[i + 1]
    if (x < x0) x0 = x
    if (y < y0) y0 = y
    if (x > x1) x1 = x
    if (y > y1) y1 = y
  }
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 }
}

export default function ChinaMap({ data = {}, onSelect, selected }) {
  const [geo, setGeo] = useState(null)
  const [hovered, setHovered] = useState(null)
  const max = Math.max(0, ...Object.values(data).map(Number).filter((n) => Number.isFinite(n)))

  useEffect(() => {
    let alive = true
    fetch('/geo/china-provinces.json')
      .then((r) => r.json())
      .then((g) => { if (alive) setGeo(g) })
      .catch(() => { if (alive) setGeo({ w: 1000, h: 927, paths: {} }) })
    return () => { alive = false }
  }, [])

  const shapes = useMemo(() => {
    if (!geo) return []
    return Object.entries(geo.paths).map(([full, d]) => {
      const short = SHORT[full] || full
      const bb = bboxOf(d[0])
      const off = LABEL_OFFSET[short] || [0, 0]
      return { full, short, d: d.join(''), bb, label: bb ? [bb.cx + off[0], bb.cy + off[1]] : null, isProvince: !!SHORT[full] }
    })
  }, [geo])

  if (!geo) {
    return (
      <div className="w-full aspect-[1000/927] rounded-2xl bg-black/[.03] animate-pulse flex items-center justify-center text-sm text-[#86868b]">
        地图加载中…
      </div>
    )
  }

  return (
    <div className="relative w-full">
      <svg viewBox={`0 0 ${geo.w} ${geo.h}`} width="100%" className="h-auto" role="img" aria-label="中国各省拆书家分布地图">
        <defs>
          <filter id="cm-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.2" floodColor="#0a2a5e" floodOpacity="0.18" />
          </filter>
        </defs>
        {shapes.map((s) => {
          const value = s.isProvince ? (data[s.short] ?? 0) : 0
          const isHover = hovered === s.short
          const isSelected = selected === s.short
          const fill = s.isProvince ? levelColor(value, max) : EMPTY
          const stroke = isSelected ? '#ff9500' : isHover ? HOVER : '#ffffff'
          const sw = isSelected ? 2.6 : isHover ? 1.6 : 0.9
          const small = s.bb && (s.bb.w < 26 || s.bb.h < 22)
          const fs = small ? 10.5 : s.bb && s.bb.w > 90 ? 13 : 11.5
          return (
            <g
              key={s.full}
              role={s.isProvince ? 'button' : undefined}
              tabIndex={s.isProvince ? 0 : undefined}
              aria-label={s.isProvince ? `${s.short} ${value}人` : undefined}
              onClick={s.isProvince && onSelect ? () => onSelect(s.short) : undefined}
              onKeyDown={s.isProvince && onSelect ? (e) => { if (e.key === 'Enter') onSelect(s.short) } : undefined}
              onMouseEnter={s.isProvince ? () => setHovered(s.short) : undefined}
              onMouseLeave={s.isProvince ? () => setHovered(null) : undefined}
              style={{ cursor: s.isProvince ? 'pointer' : 'default', outline: 'none' }}
            >
              {s.isProvince && <title>{`${s.short} ${value}人`}</title>}
              <path d={s.d} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" filter={isHover || isSelected ? 'url(#cm-shadow)' : undefined} style={{ transition: 'fill .18s, stroke .18s' }} />
              {s.isProvince && s.label && (
                <text x={s.label[0]} y={s.label[1]} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight={isSelected ? 700 : 500} fill={value > 0 ? '#0b2a55' : '#9a9aa0'} style={{ pointerEvents: 'none', userSelect: 'none', paintOrder: 'stroke', stroke: '#fff', strokeWidth: 2.2 }}>
                  {s.short}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <div className="mt-2 flex items-center justify-between text-[11px] text-[#86868b]">
        <span>数据来源：拆书帮公开拆书家名录 · 按省聚合</span>
        <span className="flex items-center gap-1.5">
          少
          {LEVELS.map((c) => (<span key={c} className="inline-block h-2.5 w-5 rounded-sm" style={{ backgroundColor: c }} />))}
          多
        </span>
      </div>
    </div>
  )
}
