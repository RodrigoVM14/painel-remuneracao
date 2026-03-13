'use client'

import { useMemo } from 'react'
import { AlertCircle, Users, DollarSign, Award } from 'lucide-react'
import { Header } from '@/components/Header'
import { Skeleton } from '@/components/ui/skeleton'
import { SellerSummaryCard, SellerSummaryCardSkeleton } from '@/components/SellerSummaryCard'
import { useManagerData } from '@/hooks/useManager'
import { calcCFMonthly } from '@/utils/calculations'
import { formatBRLInt, formatVolumeSuffix } from '@/utils/formatters'

function ErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-center gap-3 bg-[#FFF1E7] border border-[#F03D3E] rounded-2xl px-5 py-4 text-sm text-[#F03D3E]"
    >
      <AlertCircle size={18} aria-hidden="true" className="shrink-0" />
      <span className="font-medium">{message}</span>
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string
  sub?: string
  icon: React.ReactNode
  isLoading?: boolean
}

function MetricCard({ label, value, sub, icon, isLoading }: MetricCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#505E65] leading-snug">
          {label}
        </span>
        <div className="text-[#249B48]">{icon}</div>
      </div>
      {isLoading ? (
        <>
          <Skeleton className="h-7 w-36" />
          {sub !== undefined && <Skeleton className="h-3 w-24" />}
        </>
      ) : (
        <>
          <span className="text-[22px] font-bold text-[#236E39] leading-tight">{value}</span>
          {sub && <span className="text-xs text-[#505E65]">{sub}</span>}
        </>
      )}
    </div>
  )
}

function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="text-[#249B48]">{icon}</div>
      <h2 className="text-[17px] font-semibold text-[#333333]">{title}</h2>
    </div>
  )
}

export default function ManagerDashboardPage() {
  const { data, isLoading, isError } = useManagerData()

  const manager  = data?.manager
  const overview = data?.overview
  const allEmps  = data?.sellers ?? []

  const sellers    = useMemo(() => allEmps.filter(e => e.user.role === 'seller'),   [allEmps])
  const caixas     = useMemo(() => allEmps.filter(e => e.user.role === 'caixa'),    [allEmps])
  const auxiliares = useMemo(() => allEmps.filter(e => e.user.role === 'auxiliar'), [allEmps])

  // Volume C/F — apenas vendedores
  const totalCFVolume = useMemo(() => {
    if (!data) return 0
    return sellers.reduce((sum, seller) => {
      const cf = calcCFMonthly(seller.transactions, seller.summary.period, seller.summary.dsrRate)
      return sum + cf.volume
    }, 0)
  }, [data, sellers])

  // Volume e comissão serviços (caixa + auxiliar)
  const serviceEmps = useMemo(() => [...caixas, ...auxiliares], [caixas, auxiliares])

  const totalServiceVolume = useMemo(() =>
    serviceEmps.reduce((s, e) => s + e.summary.accumulated.totalVolume, 0),
    [serviceEmps]
  )

  const totalServiceCommission = useMemo(() =>
    serviceEmps.reduce((s, e) => s + e.summary.accumulated.commissionWithDsr, 0),
    [serviceEmps]
  )

  const sortedSellers = useMemo(
    () => [...sellers].sort((a, b) => b.summary.accumulated.totalVolume - a.summary.accumulated.totalVolume),
    [sellers]
  )

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <Header
        userName={manager?.name}
        storeName={manager?.store}
        isLoading={isLoading}
      />

      <main className="px-4 md:px-6 py-6 flex flex-col gap-6 max-w-2xl mx-auto">
        {isError && <ErrorAlert message="Erro ao carregar dados da loja." />}

        <div>
          <h1 className="text-[22px] font-semibold text-[#333333]">Visão Geral da Loja</h1>
          <p className="text-sm text-[#505E65] mt-1">Período atual de apuração</p>
        </div>

        {/* Vendas (sellers) — 2 cols */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[1px] text-[#505E65] mb-3">Vendedores</p>
          <div className="grid grid-cols-2 gap-4">
            <MetricCard
              label="Venda geral (sem cimento/ferro)"
              value={overview ? formatBRLInt(overview.totalVolume) : '—'}
              icon={<DollarSign size={18} aria-hidden="true" />}
              isLoading={isLoading}
            />
            <MetricCard
              label="Venda cimento/ferro"
              value={isLoading ? '—' : formatBRLInt(totalCFVolume)}
              icon={<DollarSign size={18} aria-hidden="true" />}
              isLoading={isLoading}
            />
            <MetricCard
              label="Comissão Vendas"
              value={overview ? formatBRLInt(overview.totalCommissionWithDsr) : '—'}
              sub={overview ? `${sellers.length} vendedores` : undefined}
              icon={<DollarSign size={18} aria-hidden="true" />}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Serviços (caixa + auxiliar) — 2 cols */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[1px] text-[#505E65] mb-3">Demais Funções</p>
          <div className="grid grid-cols-2 gap-4">
            <MetricCard
              label="Venda Serviços"
              value={isLoading ? '—' : formatBRLInt(totalServiceVolume)}
              icon={<DollarSign size={18} aria-hidden="true" />}
              isLoading={isLoading}
            />
            <MetricCard
              label="Comissão Serviços"
              value={isLoading ? '—' : formatBRLInt(totalServiceCommission)}
              sub={overview ? `${serviceEmps.length} colaboradores` : undefined}
              icon={<Users size={18} aria-hidden="true" />}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Vendedores */}
        <div>
          <SectionHeader icon={<Award size={16} />} title="Vendedores" />
          <div className="flex flex-col gap-3">
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => <SellerSummaryCardSkeleton key={i} />)
              : sortedSellers.map((seller) => (
                  <SellerSummaryCard key={seller.user.id} seller={seller} />
                ))
            }
          </div>
        </div>

        {/* Demais Funções (caixas + auxiliares) */}
        {(isLoading || serviceEmps.length > 0) && (
          <div>
            <SectionHeader icon={<Users size={16} />} title="Demais Funções" />
            <div className="flex flex-col gap-3">
              {isLoading
                ? <SellerSummaryCardSkeleton />
                : serviceEmps.map((emp) => (
                    <SellerSummaryCard key={emp.user.id} seller={emp} />
                  ))
              }
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
