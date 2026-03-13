import { Skeleton } from '@/components/ui/skeleton'
import { formatBRL } from '@/utils/formatters'

interface CommissionTotalsProps {
  dsrValue: number
  totalCommission: number
  isLoading?: boolean
  isProjected?: boolean
}

export function CommissionTotals({ dsrValue, totalCommission, isLoading, isProjected }: CommissionTotalsProps) {
  if (isLoading) {
    return (
      <div className="flex gap-3">
        <Skeleton className="h-16 flex-1 rounded-xl" />
        <Skeleton className="h-16 flex-1 rounded-xl" />
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      {/* DSR */}
      <div className="bg-[#E4F3E1] rounded-xl px-4 py-3 flex flex-col gap-0.5 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">DSR</span>
          {isProjected && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-white/60 text-[#505E65]">projeção</span>
          )}
        </div>
        <span className="text-[18px] font-bold text-[#236E39] leading-tight">{formatBRL(dsrValue)}</span>
      </div>

      {/* Total */}
      <div className="bg-[#236E39] rounded-xl px-4 py-3 flex flex-col gap-0.5 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[1.1px] text-white/70">Comissão Total</span>
          {isProjected && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-white/20 text-white/80">projeção</span>
          )}
        </div>
        <span className="text-[18px] font-bold text-white leading-tight">{formatBRL(totalCommission)}</span>
      </div>
    </div>
  )
}
