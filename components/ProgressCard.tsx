'use client'

import { X } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { formatBRL, formatBRLInt, formatPercent } from '@/utils/formatters'
import { getCurrentTier } from '@/utils/calculations'
import type { Tier } from '@/types'

interface ProgressCardProps {
  actualVolume: number
  projectedVolume: number
  onProjectedVolumeChange: (v: number) => void
  onReset: () => void
  isProjected: boolean
  commissionSemDsr: number
  tiers: Tier[]
  isLoading?: boolean
}

export function ProgressCard({
  actualVolume,
  projectedVolume,
  onProjectedVolumeChange,
  onReset,
  isProjected,
  commissionSemDsr,
  tiers,
  isLoading,
}: ProgressCardProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-5 border-l-4 border-[#A8DDB5]">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-52" />
          <Skeleton className="h-7 w-36" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-5 w-full rounded-full" />
          <div className="flex justify-between mt-1">
            {Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} className="h-5 w-8 rounded" />)}
          </div>
        </div>
        <Skeleton className="h-14 w-full rounded-xl" />
      </div>
    )
  }

  const sorted = [...tiers].sort((a, b) => a.min - b.min)
  const n      = sorted.length
  const sliderMax = 1_000_000

  // Pontos visuais: todos os mins das faixas + endpoint 1M
  const points = [...sorted.map(t => t.min), sliderMax]
  const np     = points.length

  const projectedTier = getCurrentTier(projectedVolume, sorted)

  // Posição CSS do ponto visual idx (0..np-1)
  const segPct = (idx: number): string =>
    `${((idx / (np - 1)) * 100).toFixed(3)}%`

  // Posição CSS do ponto médio do segmento idx (0..np-2)
  const midPct = (idx: number): string =>
    `${(((idx + 0.5) / (np - 1)) * 100).toFixed(3)}%`

  // Volume → fração visual [0,1] com distribuição em segmentos iguais
  function fillFrac(v: number): number {
    if (np <= 1) return 0
    const clamped = Math.max(0, Math.min(v, sliderMax))
    for (let i = 0; i < np - 1; i++) {
      const segStart = points[i]
      const segEnd   = points[i + 1]
      if (clamped <= segEnd || i === np - 2) {
        const fraction = segEnd > segStart
          ? Math.min((clamped - segStart) / (segEnd - segStart), 1)
          : 0
        return Math.min((i + fraction) / (np - 1), 1)
      }
    }
    return 1
  }

  // Inversa de fillFrac: fração visual [0,1] → volume
  function visualFracToVolume(frac: number): number {
    if (np <= 1) return 0
    const clamped  = Math.max(0, Math.min(1, frac))
    const segments = np - 1
    const segIdx   = Math.min(Math.floor(clamped * segments), segments - 1)
    const within   = clamped * segments - segIdx
    const segStart = points[segIdx]
    const segEnd   = points[segIdx + 1]
    return Math.round((segStart + within * (segEnd - segStart)) / 1000) * 1000
  }

  const solidFrac  = fillFrac(actualVolume)
  const projFrac   = fillFrac(projectedVolume)
  const solidWidth = `${(solidFrac * 100).toFixed(3)}%`
  const projWidth  = `${Math.max((projFrac - solidFrac) * 100, 0).toFixed(3)}%`

  function fmtPoint(v: number): string {
    if (v >= 1_000_000) return `${v / 1_000_000}M`
    if (v >= 1_000)     return `${v / 1_000}mil`
    return String(v)
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 border-l-4 border-[#A8DDB5]">

      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 className="text-[14px] font-semibold text-[#505E65] whitespace-nowrap">
            Venda atual (sem cimento/ferro)
          </h2>
          <span className="text-[22px] font-bold text-[#333333] leading-tight">
            {formatBRLInt(projectedVolume)}
          </span>
        </div>
        {isProjected && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-[11px] text-[#88939D] hover:text-[#505E65] transition-colors shrink-0 mt-1"
            aria-label="Resetar projeção"
          >
            <X size={11} aria-hidden="true" />
            Resetar
          </button>
        )}
      </div>

      {/* Bar section */}
      <div className="flex flex-col gap-0">

        {/* Marcadores de escala + hastes */}
        <div className="relative h-7">
          <span className="absolute top-0 left-0 text-[10px] font-medium text-[#505E65] leading-none">0</span>
          {points.slice(1).map((pt, bi) => {
            const idx    = bi + 1
            const isLast = idx === np - 1
            const tierAtPt = sorted.find(t => t.min === pt)
            const isActive = tierAtPt ? tierAtPt.min === projectedTier.min : false
            return (
              <div
                key={pt}
                className="absolute top-0 flex flex-col items-center gap-0.5"
                style={{ left: segPct(idx), transform: isLast ? 'translateX(-100%)' : 'translateX(-50%)' }}
              >
                <span className={`text-[10px] leading-none whitespace-nowrap ${isActive ? 'font-bold text-[#236E39]' : 'font-medium text-[#505E65]'}`}>
                  {fmtPoint(pt)}
                </span>
                <div className={`w-px h-2 ${isActive ? 'bg-[#249B48]' : 'bg-[#ADBAC2]'}`} />
              </div>
            )
          })}
        </div>

        {/* Barra + slider integrado */}
        <div className="relative" style={{ height: '20px' }}>
          <div
            className="absolute left-0 right-0 bg-[#DDE2E5] rounded-full overflow-hidden"
            style={{ top: '6px', height: '8px' }}
          >
            <div
              className="absolute inset-y-0 left-0 bg-[#249B48] rounded-full"
              style={{ width: solidWidth }}
            />
            {isProjected && (
              <div
                className="absolute inset-y-0 bg-[#A8DDB5]"
                style={{ left: solidWidth, width: projWidth }}
              />
            )}
            {/* Divisores internos (exceto 0 e 1M) */}
            {points.slice(1, -1).map((pt, bi) => (
              <div
                key={pt}
                className="absolute inset-y-0 w-px bg-white/80"
                style={{ left: segPct(bi + 1) }}
              />
            ))}
          </div>

          {/* Thumb customizado */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${(projFrac * 100).toFixed(3)}%`,
              top: '2px',
              width: '16px',
              height: '16px',
              transform: 'translateX(-50%)',
              backgroundColor: 'white',
              border: '2.5px solid #249B48',
              borderRadius: '50%',
              boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
              zIndex: 10,
            }}
          />

          {/* Range input invisível — escala visual 0-1000 */}
          <input
            type="range"
            min={0}
            max={1000}
            step={1}
            value={Math.round(projFrac * 1000)}
            onChange={(e) => onProjectedVolumeChange(visualFracToVolume(Number(e.target.value) / 1000))}
            className="absolute inset-0 w-full h-full cursor-pointer"
            style={{ opacity: 0, zIndex: 20 }}
            aria-label="Projetar volume de vendas"
          />
        </div>

        {/* % de comissão no ponto médio de cada segmento */}
        <div className="relative h-7 mt-2">
          {points.slice(0, -1).map((pt, i) => {
            const segTier   = sorted[Math.min(i, n - 1)]
            const isCurrent = segTier.min === projectedTier.min
            return (
              <span
                key={pt}
                className={`absolute top-0 text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap ${
                  isCurrent ? 'font-bold' : 'bg-[#F4F6FB] text-[#88939D] font-medium'
                }`}
                style={{
                  left: midPct(i),
                  transform: 'translateX(-50%)',
                  ...(isCurrent ? { backgroundColor: '#E4F3E1', color: '#236E39', outline: '1px solid #249B48' } : {}),
                }}
              >
                {formatPercent(segTier.rate)}
              </span>
            )
          })}
        </div>
      </div>

      {/* Commission box */}
      <div className="bg-[#E4F3E1] rounded-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
            Comissão
          </span>
          {isProjected && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-white/60 text-[#505E65]">projeção</span>
          )}
        </div>
        <span className="text-[18px] font-bold text-[#236E39] leading-tight">
          {formatBRL(commissionSemDsr)}
        </span>
      </div>
    </div>
  )
}
