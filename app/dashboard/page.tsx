'use client'

import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { Header } from '@/components/Header'
import { ProgressCard } from '@/components/ProgressCard'
import { CFCard } from '@/components/CFCard'
import { CommissionTotals } from '@/components/CommissionTotals'
import { BreakdownTable } from '@/components/BreakdownTable'
import { ServiceTable } from '@/components/ServiceTable'
import { ServiceSummaryCards } from '@/components/ServiceSummaryCards'
import { useUser, useCommissionSummary } from '@/hooks/useCommissions'
import { useTransactions } from '@/hooks/useTransactions'
import { CAIXA_SECTIONS, AUXILIAR_SECTIONS } from '@/utils/roleConfig'
import {
  getCurrentTier,
  calcCommission,
  calcCFMonthly,
  groupTransactionsByGroup,
  filterTransactionsByDate,
  filterTransactionsByMonth,
  getAvailableDates,
  getAvailableMonths,
} from '@/utils/calculations'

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

function NavArrow({
  direction, onClick, disabled, label,
}: {
  direction: 'left' | 'right'; onClick: () => void; disabled: boolean; label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-[#F4F6FB] transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#249B48]"
    >
      {direction === 'left'
        ? <ChevronLeft size={15} className="text-[#505E65]" />
        : <ChevronRight size={15} className="text-[#505E65]" />
      }
    </button>
  )
}

function DatePicker({ value, onChange, availableDates }: { value: string; onChange: (d: string) => void; availableDates: string[] }) {
  const currentIndex = availableDates.indexOf(value)
  const isNewest = currentIndex <= 0
  const isOldest = currentIndex >= availableDates.length - 1
  return (
    <div className="flex items-center gap-1">
      <CalendarDays size={13} className="text-[#505E65]" aria-hidden="true" />
      <NavArrow direction="left" onClick={() => !isOldest && onChange(availableDates[currentIndex + 1])} disabled={isOldest} label="Dia anterior" />
      <input
        type="date"
        value={value}
        min={availableDates.at(-1) ?? ''}
        max={availableDates[0] ?? ''}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        className="text-[11px] font-semibold text-[#505E65] bg-[#F4F6FB] border border-[#DDE2E5] rounded px-2 py-1 cursor-pointer focus:outline-2 focus:outline-[#249B48] transition-colors duration-200"
        aria-label="Selecionar dia para visualizar"
      />
      <NavArrow direction="right" onClick={() => !isNewest && onChange(availableDates[currentIndex - 1])} disabled={isNewest} label="Próximo dia" />
    </div>
  )
}

function MonthPicker({ value, onChange, availableMonths }: { value: string; onChange: (m: string) => void; availableMonths: string[] }) {
  const currentIndex = availableMonths.indexOf(value)
  const isNewest = currentIndex <= 0
  const isOldest = currentIndex >= availableMonths.length - 1
  return (
    <div className="flex items-center gap-1">
      <CalendarDays size={13} className="text-[#505E65]" aria-hidden="true" />
      <NavArrow direction="left" onClick={() => !isOldest && onChange(availableMonths[currentIndex + 1])} disabled={isOldest} label="Mês anterior" />
      <input
        type="month"
        value={value}
        min={availableMonths.at(-1) ?? ''}
        max={availableMonths[0] ?? ''}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        className="text-[11px] font-semibold text-[#505E65] bg-[#F4F6FB] border border-[#DDE2E5] rounded px-2 py-1 cursor-pointer focus:outline-2 focus:outline-[#249B48] transition-colors duration-200"
        aria-label="Selecionar mês para visualizar"
      />
      <NavArrow direction="right" onClick={() => !isNewest && onChange(availableMonths[currentIndex - 1])} disabled={isNewest} label="Próximo mês" />
    </div>
  )
}

export default function DashboardPage() {
  const { data: user,             isLoading: userLoading,    isError: userError    } = useUser()
  const { data: summary,          isLoading: summaryLoading, isError: summaryError } = useCommissionSummary()
  const { data: transactionsData, isLoading: transLoading,   isError: transError   } = useTransactions()

  const allTransactions = useMemo(() => transactionsData?.items ?? [], [transactionsData])
  const availableDates  = useMemo(() => getAvailableDates(allTransactions),  [allTransactions])
  const availableMonths = useMemo(() => getAvailableMonths(allTransactions), [allTransactions])

  const [selectedDate,  setSelectedDate]  = useState<string>(() => new Date().toISOString().split('T')[0])
  const [selectedMonth, setSelectedMonth] = useState<string>(() => new Date().toISOString().slice(0, 7))

  const role = user?.role ?? 'seller'
  const isSeller  = role === 'seller'
  const sections  = role === 'caixa' ? CAIXA_SECTIONS : role === 'auxiliar' ? AUXILIAR_SECTIONS : null

  // CF monthly data (actual) — seller only
  const cfData = useMemo(() => {
    if (!summary || !isSeller) return { volume: 0, commission: 0, commissionWithDsr: 0 }
    return calcCFMonthly(allTransactions, summary.period, summary.dsrRate)
  }, [allTransactions, summary, isSeller])

  // Projection state — initialized from actual data when loaded
  const actualVolume = summary?.accumulated.totalVolume ?? 0
  const [projectedVolume, setProjectedVolume] = useState<number>(0)
  const [cfSimVolume,     setCfSimVolume]     = useState<number>(0)

  useEffect(() => { if (summary) setProjectedVolume(summary.accumulated.totalVolume) }, [summary])
  useEffect(() => { if (cfData.volume > 0) setCfSimVolume(cfData.volume) }, [cfData.volume])

  // Commission calculations — seller only
  const comm1 = useMemo(() => {
    if (!summary || summary.tiers.length === 0) return 0
    const tier = getCurrentTier(projectedVolume, summary.tiers)
    return calcCommission(projectedVolume, tier.rate)
  }, [projectedVolume, summary])

  const comm2 = useMemo(() => {
    if (!summary) return 0
    return cfSimVolume * summary.cfRate
  }, [cfSimVolume, summary])

  const dsrValue        = useMemo(() => (comm1 + comm2) * (summary?.dsrRate ?? 0), [comm1, comm2, summary])
  const totalCommission = useMemo(() => (comm1 + comm2) + dsrValue, [comm1, comm2, dsrValue])

  // Breakdown data
  const dailyTransactions = useMemo(
    () => filterTransactionsByDate(allTransactions, selectedDate),
    [allTransactions, selectedDate]
  )
  const dailyGroups = useMemo(() => {
    if (!summary || !isSeller) return []
    return groupTransactionsByGroup(dailyTransactions, summary.dsrRate)
  }, [dailyTransactions, summary, isSeller])

  const monthlyTransactions = useMemo(
    () => filterTransactionsByMonth(allTransactions, selectedMonth),
    [allTransactions, selectedMonth]
  )
  const monthlyGroups = useMemo(() => {
    if (!summary || !isSeller) return []
    return groupTransactionsByGroup(monthlyTransactions, summary.dsrRate)
  }, [monthlyTransactions, summary, isSeller])

  const isLoading = summaryLoading || transLoading

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <Header userName={user?.name} storeName={user?.store} isLoading={userLoading} />

      <main className="px-4 py-4 max-w-lg mx-auto flex flex-col gap-4">
        {userError    && <ErrorAlert message="Erro ao carregar dados do usuário." />}
        {summaryError && <ErrorAlert message="Erro ao carregar resumo de comissões." />}
        {transError   && <ErrorAlert message="Erro ao carregar transações." />}

        {/* Vendedor: ProgressCard + CFCard + CommissionTotals + BreakdownTables */}
        {isSeller && (
          <>
            <ProgressCard
              actualVolume={actualVolume}
              projectedVolume={projectedVolume}
              onProjectedVolumeChange={setProjectedVolume}
              onReset={() => setProjectedVolume(actualVolume)}
              isProjected={projectedVolume !== actualVolume}
              commissionSemDsr={comm1}
              tiers={summary?.tiers ?? []}
              isLoading={isLoading}
            />
            <CFCard
              actualVolume={cfData.volume}
              simVolume={cfSimVolume}
              onSimVolumeChange={setCfSimVolume}
              onReset={() => setCfSimVolume(cfData.volume)}
              isSimulated={cfSimVolume !== cfData.volume}
              commission={comm2}
              cfRate={summary?.cfRate ?? 0}
              isLoading={isLoading}
            />
            <CommissionTotals
              dsrValue={dsrValue}
              totalCommission={totalCommission}
              isProjected={projectedVolume !== actualVolume || cfSimVolume !== cfData.volume}
              isLoading={isLoading}
            />
            <BreakdownTable
              title="Mês"
              groups={monthlyGroups}
              isLoading={transLoading}
              ariaLabel={`Detalhamento de transações do mês ${selectedMonth}`}
              headerAction={
                availableMonths.length > 0 ? (
                  <MonthPicker value={selectedMonth} onChange={setSelectedMonth} availableMonths={availableMonths} />
                ) : undefined
              }
            />
            <BreakdownTable
              title="Dia"
              groups={dailyGroups}
              transactions={dailyTransactions}
              dsrRate={summary?.dsrRate ?? 0}
              isLoading={transLoading}
              ariaLabel={`Detalhamento de transações do dia ${selectedDate}`}
              headerAction={
                availableDates.length > 0 ? (
                  <DatePicker value={selectedDate} onChange={setSelectedDate} availableDates={availableDates} />
                ) : undefined
              }
            />
          </>
        )}

        {/* Caixa / Auxiliar: cards de resumo + ServiceTables */}
        {!isSeller && sections && (
          <>
            <ServiceSummaryCards transactions={monthlyTransactions} isLoading={transLoading} />
            <ServiceTable
              title="Mês"
              sections={sections}
              transactions={monthlyTransactions}
              isLoading={transLoading}
              headerAction={
                availableMonths.length > 0 ? (
                  <MonthPicker value={selectedMonth} onChange={setSelectedMonth} availableMonths={availableMonths} />
                ) : undefined
              }
            />
            <ServiceTable
              title="Dia"
              sections={sections}
              transactions={dailyTransactions}
              isLoading={transLoading}
              headerAction={
                availableDates.length > 0 ? (
                  <DatePicker value={selectedDate} onChange={setSelectedDate} availableDates={availableDates} />
                ) : undefined
              }
            />
          </>
        )}
      </main>
    </div>
  )
}
