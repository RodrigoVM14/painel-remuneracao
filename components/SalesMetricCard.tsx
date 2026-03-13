import { Skeleton } from '@/components/ui/skeleton'
import { formatBRLInt, formatPercent, formatBRL } from '@/utils/formatters'

interface SalesMetricCardProps {
  label: string
  volume?: number
  commission?: number
  rate?: number       // shown as badge (e.g. current tier % or CF fixed rate)
  rateLabel?: string  // e.g. "atual" | "fixo"
  isLoading?: boolean
}

export function SalesMetricCard({ label, volume, commission, rate, rateLabel, isLoading }: SalesMetricCardProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-4 w-10 rounded" />
        </div>
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-3 w-20" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-1.5 border-l-4 border-[#A8DDB5]">
      {/* Label + rate badge */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
          {label}
        </span>
        {rate !== undefined && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E4F3E1] text-[#236E39] font-semibold">
            {formatPercent(rate)}{rateLabel ? ` ${rateLabel}` : ''}
          </span>
        )}
      </div>

      {/* Volume */}
      <p className="text-[22px] font-bold text-[#333333] leading-tight">
        {volume != null ? formatBRLInt(volume) : '—'}
      </p>

      {/* Commission */}
      {commission !== undefined && (
        <p className="text-sm text-[#505E65]">
          Comissão:{' '}
          <span className="font-semibold text-[#236E39]">
            {formatBRL(commission)}
          </span>
        </p>
      )}
    </div>
  )
}
