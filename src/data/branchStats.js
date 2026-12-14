import { CITY_TO_PROVINCE } from './chinaGeo.js'

export function provinceOfCity(city) {
  return CITY_TO_PROVINCE[city] || '其他'
}

export function overview(people) {
  let branches = new Set()
  let certified = 0
  let level3 = 0
  let level2 = 0
  let trainerTagged = 0
  let preparing = 0
  const provinces = new Set()
  for (const p of people) {
    if (p.r !== '筹备分舵') branches.add(p.r)
    if (p.r === '筹备分舵') preparing++
    const has3 = !!p.no3
    const has2 = !!p.no2
    if (has3 || has2) certified++
    if (has3) level3++
    if (has2) level2++
    if (Array.isArray(p.t) && p.t.some((t) => t.includes('讲师'))) trainerTagged++
    provinces.add(provinceOfCity(p.c))
  }
  return {
    total: people.length,
    branches: branches.size,
    certified,
    level3,
    level2,
    trainerTagged,
    provinces: provinces.size,
    preparing,
  }
}

export function provinceAgg(people) {
  const map = new Map()
  for (const p of people) {
    const name = provinceOfCity(p.c)
    if (!map.has(name)) map.set(name, { name, count: 0, trainers: 0, branches: new Set() })
    const row = map.get(name)
    row.count++
    if (p.no3 || p.no2) row.trainers++
    row.branches.add(p.r)
  }
  return [...map.values()].sort((a, b) => b.count - a.count)
}

export function trainerAgg(people) {
  return people
    .filter((p) => p.no3 || p.no2)
    .map((p) => ({
      name: p.n,
      branch: p.r,
      city: p.c,
      level: p.no3 ? '三级' : '二级',
      tags: Array.isArray(p.t) ? p.t : [],
    }))
    .sort((a, b) => {
      if (a.level !== b.level) return a.level === '三级' ? -1 : 1
      return a.name.localeCompare(b.name, 'zh')
    })
}

export function cityAgg(people) {
  const map = new Map()
  for (const p of people) {
    if (!map.has(p.c)) map.set(p.c, { name: p.c, count: 0, province: provinceOfCity(p.c) })
    map.get(p.c).count++
  }
  return [...map.values()].sort((a, b) => b.count - a.count).slice(0, 30)
}

export function nearestBranches(people, province, limit = 6) {
  const map = new Map()
  for (const p of people) {
    if (provinceOfCity(p.c) !== province) continue
    if (!map.has(p.r)) map.set(p.r, { name: p.r, count: 0, trainers: 0 })
    const row = map.get(p.r)
    row.count++
    if (p.no3 || p.no2) row.trainers++
  }
  return [...map.values()].sort((a, b) => b.count - a.count).slice(0, limit)
}
