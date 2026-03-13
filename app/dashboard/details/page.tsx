'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Header } from '@/components/Header'
import { BreakdownTable } from '@/components/BreakdownTable'
import { ExportButton } from '@/components/ExportButton'
import { useUser, useCommissionSummary } from '@/hooks/useCommissions'
import { useTransactions } from '@/hooks/useTransactions'
import { groupTransactionsByGroup, filterTransactionsByDate } from '@/utils/calculations'
import { formatDate } from '@/utils/formatters'

export default function DetailsPage() {
  const { data: user, isLoading: userLoading } = useUser()
  const { data: summary, isLoading: summaryLoading } = useCommissionSummary()
  const { data: transactionsData, isLoading: transLoading } = useTransactions()

  const availableDates = useMemo(() => {
    if (!transactionsData) return []
    return [...new Set(transactionsData.items.map((t) => t.date))].sort().reverse()
  }, [transactionsData])

  const groupsByDate = useMemo(() => {
    if (!transactionsData || !summary) return []
    return availableDates.map((date) => {
      const transactions = filterTransactionsByDate(transactionsData.items, date)
      const groups = groupTransactionsByGroup(transactions, summary.dsrRate)
      return { date, groups, transactions }
    })
  }, [availableDates, transactionsData, summary])

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <Header userName={user?.name} storeName={user?.store} isLoading={userLoading} />

      <main className="px-4 md:px-6 py-6 flex flex-col gap-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-sm hover:bg-[#F4F6FB] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#249B48]"
            aria-label="Voltar ao dashboard"
          >
            <ArrowLeft size={16} className="text-[#505E65]" />
          </Link>
          <h1 className="text-[24px] font-semibold text-[#333333]">Detalhamento por Dia</h1>
        </div>

        {groupsByDate.map(({ date, groups, transactions }) => (
          <BreakdownTable
            key={date}
            title={`Transações de ${formatDate(date)}`}
            groups={groups}
            transactions={transactions}
            dsrRate={summary?.dsrRate ?? 0}
            isLoading={transLoading || summaryLoading}
            ariaLabel={`Detalhamento de transações do dia ${formatDate(date)}`}
          />
        ))}

        {!transLoading && groupsByDate.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
            <p className="text-sm font-medium text-[#88939D]">
              Nenhuma transação registrada neste período.
            </p>
          </div>
        )}

        <div className="flex justify-end pb-6">
          <ExportButton
            transactions={transactionsData?.items ?? []}
            dsrRate={summary?.dsrRate ?? 0.22}
            disabled={transLoading || !transactionsData}
          />
        </div>
      </main>
    </div>
  )
}
