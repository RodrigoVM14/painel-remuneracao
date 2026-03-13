import type { Tier, SimulationResult, CFSimulationResult, TierWithPotential, Transaction, BreakdownRow, BreakdownGroup, SellerData, StoreOverview } from '@/types'

export function getCurrentTier(volume: number, tiers: Tier[]): Tier {
  const sorted = [...tiers].sort((a, b) => a.min - b.min)
  let current = sorted[0]
  for (const tier of sorted) {
    if (volume >= tier.min) {
      current = tier
    }
  }
  return current
}

export function getNextTier(volume: number, tiers: Tier[]): Tier | null {
  const current = getCurrentTier(volume, tiers)
  const sorted = [...tiers].sort((a, b) => a.min - b.min)
  const currentIndex = sorted.findIndex((t) => t.min === current.min)
  return sorted[currentIndex + 1] ?? null
}

export function calcCommission(volume: number, rate: number): number {
  return Math.abs(volume) * rate * (volume < 0 ? -1 : 1)
}

export function calcCommissionWithDsr(commission: number, dsrRate: number): number {
  return commission * (1 + dsrRate)
}

export function calcProgress(volume: number, tier: Tier): number {
  if (tier.max === null) return 100
  const rangeSize = tier.max - tier.min
  const progress = ((volume - tier.min) / rangeSize) * 100
  return Math.min(Math.max(progress, 0), 100)
}

export function calcRemainingToNextTier(volume: number, tier: Tier): number | null {
  if (tier.max === null) return null
  return Math.max(tier.max - volume, 0)
}

export function calcTiersWithPotential(
  currentVolume: number,
  tiers: Tier[],
  dsrRate: number
): TierWithPotential[] {
  const currentTier = getCurrentTier(currentVolume, tiers)
  return tiers.map((tier) => {
    const maxVolume = tier.max ?? tier.min * 1.5
    const potentialCommission = maxVolume * tier.rate
    const potentialWithDsr = calcCommissionWithDsr(potentialCommission, dsrRate)
    return {
      ...tier,
      potentialEarnings: potentialWithDsr,
      isCurrent: tier.min === currentTier.min,
    }
  })
}

export function simulate(
  currentVolume: number,
  additionalVolume: number,
  tiers: Tier[],
  dsrRate: number
): SimulationResult {
  const newVolume = currentVolume + additionalVolume
  const newTier = getCurrentTier(newVolume, tiers)
  const newCommission = calcCommission(newVolume, newTier.rate)
  const newCommissionWithDsr = calcCommissionWithDsr(newCommission, dsrRate)
  return { newVolume, newTier, newCommission, newCommissionWithDsr }
}

// Simulação de C/F: taxa fixa, não afeta progressão de faixa
export function simulateCF(
  volume: number,
  cfRate: number,
  dsrRate: number
): CFSimulationResult {
  const commission = volume * cfRate
  const commissionWithDsr = calcCommissionWithDsr(commission, dsrRate)
  return { volume, commission, commissionWithDsr }
}

// Agrupa transações em 3 grupos: Vendas Gerais, Cimento/Ferro, Devoluções
export function groupTransactionsByGroup(
  transactions: Transaction[],
  dsrRate: number
): BreakdownGroup[] {
  function buildRowMap(txs: Transaction[]): BreakdownRow[] {
    const map = new Map<string, BreakdownRow>()
    for (const t of txs) {
      const commissionWithDsr = calcCommissionWithDsr(t.commission, dsrRate)
      const existing = map.get(t.area)
      if (existing) {
        existing.quantity += 1
        existing.volume += t.volume
        existing.commission += t.commission
        existing.commissionWithDsr += commissionWithDsr
        existing.isRefund = existing.volume < 0
      } else {
        map.set(t.area, {
          area: t.area,
          quantity: 1,
          volume: t.volume,
          commission: t.commission,
          commissionWithDsr,
          isRefund: t.volume < 0,
        })
      }
    }
    return Array.from(map.values())
  }

  const salesGeneral = transactions.filter((t) => t.type === 'sale' && t.area !== 'Cimento/Ferro')
  const salesCF      = transactions.filter((t) => t.type === 'sale' && t.area === 'Cimento/Ferro')
  const refunds      = transactions.filter((t) => t.type === 'refund')

  function sumGroup(rows: BreakdownRow[]) {
    return {
      volume: rows.reduce((s, r) => s + r.volume, 0),
      commission: rows.reduce((s, r) => s + r.commission, 0),
      commissionWithDsr: rows.reduce((s, r) => s + r.commissionWithDsr, 0),
    }
  }

  const generalRows = buildRowMap(salesGeneral)
  const cfRows      = buildRowMap(salesCF)
  const refundRows  = buildRowMap(refunds)

  const groups: BreakdownGroup[] = []

  if (generalRows.length > 0 || salesGeneral.length === 0) {
    const s = sumGroup(generalRows)
    groups.push({ label: 'Vendas Gerais', ...s, rows: generalRows, isRefund: false })
  }

  if (cfRows.length > 0) {
    const s = sumGroup(cfRows)
    groups.push({ label: 'Cimento/Ferro', ...s, rows: cfRows, isRefund: false })
  }

  if (refundRows.length > 0) {
    const s = sumGroup(refundRows)
    groups.push({ label: 'Devoluções', ...s, rows: refundRows, isRefund: true })
  }

  return groups
}

export function filterTransactionsByDate(
  transactions: Transaction[],
  date: string
): Transaction[] {
  return transactions.filter((t) => t.date === date)
}

// month: 'YYYY-MM'
export function filterTransactionsByMonth(
  transactions: Transaction[],
  month: string
): Transaction[] {
  return transactions.filter((t) => t.date.startsWith(month))
}

// Returns unique 'YYYY-MM-DD' dates present in the transaction list, newest first
export function getAvailableDates(transactions: Transaction[]): string[] {
  return [...new Set(transactions.map((t) => t.date))].sort().reverse()
}

// Returns unique 'YYYY-MM' months present in the transaction list, newest first
export function getAvailableMonths(transactions: Transaction[]): string[] {
  return [...new Set(transactions.map((t) => t.date.slice(0, 7)))].sort().reverse()
}

// Projects end-of-month volume based on current pace (calendar days)
export function calcTendency(volume: number, today: Date): number {
  const daysElapsed = today.getDate()
  const totalDays = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  if (daysElapsed === 0) return volume
  return Math.round((volume / daysElapsed) * totalDays)
}

// Returns days elapsed and total days in month for a given date
export function calcTendencyDays(today: Date): { elapsed: number; total: number } {
  const elapsed = today.getDate()
  const total = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  return { elapsed, total }
}

// Aggregates CF (Cimento/Ferro) sales for a given month
export function calcCFMonthly(
  transactions: Transaction[],
  month: string,
  dsrRate: number
): { volume: number; commission: number; commissionWithDsr: number } {
  const cf = transactions.filter(
    (t) => t.area === 'Cimento/Ferro' && t.type === 'sale' && t.date.startsWith(month)
  )
  const volume     = cf.reduce((s, t) => s + t.volume, 0)
  const commission = cf.reduce((s, t) => s + t.commission, 0)
  return { volume, commission, commissionWithDsr: calcCommissionWithDsr(commission, dsrRate) }
}

export function calcStoreOverview(sellers: SellerData[]): StoreOverview {
  const totals = sellers.reduce(
    (acc, s) => ({
      totalVolume: acc.totalVolume + s.summary.accumulated.totalVolume,
      totalCommission: acc.totalCommission + s.summary.accumulated.commissionWithoutDsr,
      totalCommissionWithDsr: acc.totalCommissionWithDsr + s.summary.accumulated.commissionWithDsr,
    }),
    { totalVolume: 0, totalCommission: 0, totalCommissionWithDsr: 0 }
  )
  const top = sellers.reduce(
    (best, s) =>
      s.summary.accumulated.commissionWithDsr > best.commission
        ? { name: s.user.name, commission: s.summary.accumulated.commissionWithDsr }
        : best,
    { name: '', commission: 0 }
  )
  return { ...totals, sellersCount: sellers.length, topSeller: top }
}
