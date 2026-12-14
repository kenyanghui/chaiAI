import { useState } from 'react'

const PROVINCES = [
  { name: '新疆', x: 60, y: 150, w: 180, h: 150 },
  { name: '西藏', x: 100, y: 320, w: 170, h: 110 },
  { name: '青海', x: 230, y: 240, w: 110, h: 90 },
  { name: '甘肃', x: 260, y: 130, w: 130, h: 80 },
  { name: '内蒙古', x: 380, y: 90, w: 260, h: 80 },
  { name: '宁夏', x: 330, y: 210, w: 45, h: 60 },
  { name: '陕西', x: 380, y: 200, w: 70, h: 90 },
  { name: '山西', x: 450, y: 200, w: 50, h: 80 },
  { name: '河北', x: 500, y: 210, w: 70, h: 60 },
  { name: '北京', x: 545, y: 185, w: 28, h: 24 },
  { name: '天津', x: 578, y: 195, w: 22, h: 20 },
  { name: '黑龙江', x: 660, y: 10, w: 150, h: 80 },
  { name: '吉林', x: 680, y: 100, w: 70, h: 60 },
  { name: '辽宁', x: 650, y: 170, w: 70, h: 55 },
  { name: '山东', x: 520, y: 290, w: 75, h: 60 },
  { name: '河南', x: 440, y: 300, w: 75, h: 60 },
  { name: '江苏', x: 560, y: 330, w: 50, h: 50 },
  { name: '安徽', x: 510, y: 360, w: 50, h: 55 },
  { name: '上海', x: 615, y: 340, w: 22, h: 22 },
  { name: '浙江', x: 570, y: 385, w: 45, h: 45 },
  { name: '湖北', x: 440, y: 370, w: 75, h: 50 },
  { name: '江西', x: 520, y: 420, w: 50, h: 55 },
  { name: '湖南', x: 445, y: 425, w: 60, h: 60 },
  { name: '四川', x: 280, y: 340, w: 90, h: 80 },
  { name: '重庆', x: 370, y: 390, w: 40, h: 40 },
  { name: '贵州', x: 365, y: 435, w: 55, h: 50 },
  { name: '云南', x: 280, y: 450, w: 80, h: 100 },
  { name: '广西', x: 420, y: 490, w: 70, h: 65 },
  { name: '广东', x: 490, y: 490, w: 80, h: 55 },
  { name: '福建', x: 585, y: 450, w: 50, h: 55 },
  { name: '台湾', x: 650, y: 450, w: 35, h: 65 },
  { name: '海南', x: 460, y: 580, w: 40, h: 35 },
  { name: '香港', x: 545, y: 550, w: 18, h: 16 },
  { name: '澳门', x: 520, y: 555, w: 16, h: 14 },
]

const LEVELS = ['#cfe3ff', '#a8ccf7', '#7fb3ef', '#4f97e8', '#0071e3']
const EMPTY = '#e8e8ed'

function levelColor(value, max) {
  if (value == null || value <= 0 || max <= 0) return EMPTY
  const idx = Math.min(4, Math.floor((value / max) * 5))
  return LEVELS[idx]
}

export default function ChinaMap({ data = {}, onSelect, selected }) {
  const [hovered, setHovered] = useState(null)
  const max = Math.max(0, ...Object.values(data).map(Number).filter((n) => Number.isFinite(n)))

  return (
    <div className="relative w-full">
      <p className="absolute left-0 top-0 text-xs text-gray-400">示意图 · 按省聚合，非精确边界</p>
      <div className="absolute right-0 top-0 flex items-center gap-1 text-xs text-gray-500">
        <span>少</span>
        {LEVELS.map((c) => (
          <span key={c} className="inline-block h-3 w-5 rounded-sm" style={{ backgroundColor: c }} />
        ))}
        <span>多</span>
      </div>
      <svg viewBox="0 0 1000 800" width="100%" className="h-auto" role="img" aria-label="中国各省人数分布示意图">
        {PROVINCES.map((p) => {
          const value = data[p.name] ?? 0
          const isHover = hovered === p.name
          const isSelected = selected === p.name
          const fontSize = p.w < 40 ? 11 : p.w < 60 ? 12 : 13
          const stroke = isSelected ? '#ff9500' : isHover ? '#00337a' : '#ffffff'
          const strokeWidth = isSelected ? 3 : isHover ? 2 : 1
          return (
            <g
              key={p.name}
              role="button"
              tabIndex={0}
              aria-label={`${p.name} ${value}人`}
              onClick={() => onSelect && onSelect(p.name)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && onSelect) onSelect(p.name)
              }}
              onMouseEnter={() => setHovered(p.name)}
              onMouseLeave={() => setHovered(null)}
              style={{ cursor: 'pointer', outline: 'none' }}
            >
              <title>{`${p.name} ${value}人`}</title>
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx={8}
                fill={levelColor(value, max)}
                stroke={stroke}
                strokeWidth={strokeWidth}
              />
              <text
                x={p.x + p.w / 2}
                y={p.y + p.h / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={fontSize}
                fill="#1d1d1f"
                style={{ pointerEvents: 'none', userSelect: 'none' }}
              >
                {p.name}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
