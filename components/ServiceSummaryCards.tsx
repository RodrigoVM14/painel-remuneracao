import { Skeleton } from '@/components/ui/skeleton'
import type { Transaction } from '@/types'
import { formatBRLInt } from '@/utils/formatters'
import { DollarSign } from 'lucide-react'

interface ServiceSummaryCardsProps {
  transactions: Transaction[]
  isLoading?: boolean
}

export function ServiceSummaryCards({ transactions, isLoading }: ServiceSummaryCardsProps) {
  const totalVolume     = transactions.reduce((s, t) => s + t.volume,     0)
  const totalCommission = transactions.reduce((s, t) => s + t.commission, 0)

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Venda Total */}
      <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#505E65] leading-snug">Venda Total</span>
          <DollarSign size={15} className="text-[#ADBAC2]" aria-hidden="true" />
        </div>
        {isLoading ? (
          <Skeleton className="h-7 w-28" />
        ) : (
          <span className="text-[20px] font-bold text-[#333333] leading-tight">
            {formatBRLInt(totalVolume)}
          </span>
        )}
      </div>

      {/* Comissão Total */}
      <div className="bg-[#E4F3E1] rounded-2xl p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#505E65] leading-snug">Comissão Total</span>
          <DollarSign size={15} className="text-[#249B48]" aria-hidden="true" />
        </div>
        {isLoading ? (
          <Skeleton className="h-7 w-28" />
        ) : (
          <span className="text-[20px] font-bold text-[#236E39] leading-tight">
            {formatBRLInt(totalCommission)}
          </span>
        )}
      </div>
    </div>
  )
}
