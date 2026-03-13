import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'
import type { SellerData } from '@/types'
import { formatBRLInt, formatVolumeSuffix, formatPercent } from '@/utils/formatters'
import { getCurrentTier, calcCFMonthly } from '@/utils/calculations'
import { User, ChevronRight } from 'lucide-react'

interface SellerSummaryCardProps {
  seller: SellerData
}

const ROLE_LABEL: Record<string, string> = {
  seller:   'Vendedor',
  caixa:    'Caixa',
  auxiliar: 'Auxiliar Op.',
}

const ROLE_COLORS: Record<string, { bg: string; text: string }> = {
  seller:   { bg: '#E4F3E1', text: '#236E39' },
  caixa:    { bg: '#E8F0FE', text: '#1A56DB' },
  auxiliar: { bg: '#FEF3C7', text: '#92400E' },
}

export function SellerSummaryCard({ seller }: SellerSummaryCardProps) {
  const { user, summary, transactions } = seller
  const role    = user.role
  const colors  = ROLE_COLORS[role] ?? ROLE_COLORS.seller
  const isSeller = role === 'seller'

  const currentTier = isSeller && summary.tiers.length > 0
    ? getCurrentTier(summary.accumulated.totalVolume, summary.tiers)
    : null

  const cfData = isSeller
    ? calcCFMonthly(transactions, summary.period, summary.dsrRate)
    : { volume: 0, commission: 0, commissionWithDsr: 0 }

  const badgeLabel = currentTier
    ? `Faixa ${formatPercent(currentTier.rate)}`
    : ROLE_LABEL[role] ?? role

  return (
    <Link
      href={`/manager/seller/${user.id}`}
      className="block bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-[#249B48] focus-visible:outline-offset-2"
      aria-label={`Ver detalhes de ${user.name}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: colors.bg }}>
            <User size={16} style={{ color: colors.text }} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#333333] leading-tight">{user.name}</p>
            <span
              className="inline-block mt-0.5 text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wide"
              style={{ backgroundColor: colors.bg, color: colors.text }}
            >
              {badgeLabel}
            </span>
          </div>
        </div>
        <ChevronRight size={16} className="text-[#88939D] shrink-0 mt-0.5" aria-hidden="true" />
      </div>

      {isSeller ? (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Venda geral (sem C/F)
            </span>
            <span className="text-sm font-semibold text-[#333333]">
              {formatBRLInt(summary.accumulated.totalVolume)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Venda cimento/ferro
            </span>
            <span className="text-sm font-semibold text-[#333333]">
              {formatBRLInt(cfData.volume)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Comissão + DSR
            </span>
            <span className="text-sm font-bold text-[#236E39]">
              {formatBRLInt(summary.accumulated.commissionWithDsr + cfData.commissionWithDsr)}
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Venda Serviços
            </span>
            <span className="text-sm font-semibold text-[#333333]">
              {formatBRLInt(summary.accumulated.totalVolume)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Comissão
            </span>
            <span className="text-sm font-semibold text-[#333333]">
              {formatBRLInt(summary.accumulated.commissionWithoutDsr)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-semibold uppercase tracking-[1px] text-[#505E65] leading-tight">
              Com DSR
            </span>
            <span className="text-sm font-bold" style={{ color: colors.text }}>
              {formatBRLInt(summary.accumulated.commissionWithDsr)}
            </span>
          </div>
        </div>
      )}
    </Link>
  )
}

export function SellerSummaryCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <div className="flex items-center gap-3">
        <Skeleton className="w-9 h-9 rounded-full" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    </div>
  )
}
