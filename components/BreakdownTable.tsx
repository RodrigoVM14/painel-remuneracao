'use client'

import { Fragment, useState } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import type { BreakdownGroup, Transaction } from '@/types'
import { formatBRLInt } from '@/utils/formatters'
import { ChevronDown, ChevronRight, Inbox, TrendingDown } from 'lucide-react'

interface BreakdownTableProps {
  title: string
  groups?: BreakdownGroup[]
  transactions?: Transaction[]
  dsrRate?: number
  isLoading?: boolean
  ariaLabel: string
  headerAction?: React.ReactNode
}

const COLS = ['Área', 'Qtd.', 'Venda', 'Comissão']

export function BreakdownTable({
  title,
  groups,
  transactions,
  isLoading,
  ariaLabel,
  headerAction,
}: BreakdownTableProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set())
  const [expandedAreas,  setExpandedAreas]  = useState<Set<string>>(new Set())

  function toggleGroup(label: string) {
    setExpandedGroups((prev) => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })
  }

  function toggleArea(key: string) {
    setExpandedAreas((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  const total = groups && groups.length > 0
    ? {
        volume:     groups.reduce((s, g) => s + g.volume, 0),
        commission: groups.reduce((s, g) => s + g.commission, 0),
      }
    : null

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#DDE2E5] flex items-center justify-between gap-4">
        <h2 className="text-[17px] font-semibold text-[#333333] shrink-0">{title}</h2>
        {headerAction && <div className="flex justify-end">{headerAction}</div>}
      </div>

      <table className="w-full" aria-label={ariaLabel}>
        <caption className="sr-only">{ariaLabel}</caption>
        <thead>
          <tr className="border-b border-[#DDE2E5]">
            {COLS.map((col, i) => (
              <th
                key={col}
                scope="col"
                className={`py-2.5 text-left text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65] ${i === 0 ? 'pl-3 pr-2' : 'px-2'}`}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <tr key={i} className="border-b border-[#DDE2E5]">
                {Array.from({ length: 4 }).map((_, j) => (
                  <td key={j} className="px-2 py-2.5">
                    <Skeleton className="h-3 w-12" />
                  </td>
                ))}
              </tr>
            ))
          ) : !groups || groups.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center">
                <div className="flex flex-col items-center gap-2 text-[#88939D]">
                  <Inbox size={22} aria-hidden="true" />
                  <span className="text-xs font-medium">Nenhuma transação encontrada</span>
                </div>
              </td>
            </tr>
          ) : (
            <>
              {groups.map((group) => {
                const isGroupExpanded = expandedGroups.has(group.label)
                const groupColor      = group.isRefund ? 'text-[#F03D3E]' : 'text-[#236E39]'
                const groupQty        = group.rows.reduce((s, r) => s + r.quantity, 0)

                return (
                  <Fragment key={group.label}>
                    {/* Linha do Grupo */}
                    <tr
                      className="border-b border-[#DDE2E5] cursor-pointer hover:bg-[#F4F6FB] transition-colors duration-200"
                      onClick={() => toggleGroup(group.label)}
                    >
                      <td className="pl-3 pr-2 py-2.5">
                        <div className="flex items-center gap-1.5">
                          {isGroupExpanded
                            ? <ChevronDown size={13} className="text-[#505E65] shrink-0" aria-hidden="true" />
                            : <ChevronRight size={13} className="text-[#505E65] shrink-0" aria-hidden="true" />
                          }
                          {group.isRefund && (
                            <TrendingDown size={12} className="text-[#F03D3E] shrink-0" aria-hidden="true" />
                          )}
                          <span className={`text-xs font-semibold ${groupColor}`}>
                            {group.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className="text-xs text-[#505E65]">{groupQty}</span>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className={`text-xs font-semibold ${group.volume < 0 ? 'text-[#F03D3E]' : 'text-[#333333]'}`}>
                          {formatBRLInt(group.volume)}
                        </span>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className={`text-xs font-semibold ${group.commission < 0 ? 'text-[#F03D3E]' : 'text-[#333333]'}`}>
                          {formatBRLInt(group.commission)}
                        </span>
                      </td>
                    </tr>

                    {/* Sub-áreas */}
                    {isGroupExpanded && group.rows.map((row) => {
                      const areaKey        = `${group.label}-${row.area}`
                      const isAreaExpanded = expandedAreas.has(areaKey)
                      const canDrilldown   = !!transactions

                      const areaTransactions = transactions
                        ? transactions.filter(
                            (t) =>
                              t.area === row.area &&
                              (group.isRefund ? t.type === 'refund' : t.type === 'sale')
                          )
                        : []

                      const rowColor = row.isRefund || row.volume < 0 ? 'text-[#F03D3E]' : 'text-[#505E65]'

                      return (
                        <Fragment key={areaKey}>
                          <tr
                            className={`border-b border-[#DDE2E5] bg-[#FAFBFC] ${canDrilldown ? 'cursor-pointer hover:bg-[#F0F4F8]' : ''} transition-colors duration-200`}
                            onClick={canDrilldown ? () => toggleArea(areaKey) : undefined}
                          >
                            <td className="pl-7 pr-2 py-2">
                              <div className="flex items-center gap-1.5">
                                {canDrilldown && (
                                  isAreaExpanded
                                    ? <ChevronDown size={12} className="text-[#88939D] shrink-0" aria-hidden="true" />
                                    : <ChevronRight size={12} className="text-[#88939D] shrink-0" aria-hidden="true" />
                                )}
                                <span className={`text-xs ${rowColor}`}>{row.area}</span>
                              </div>
                            </td>
                            <td className="px-2 py-2">
                              <span className="text-xs text-[#88939D]">{row.quantity}</span>
                            </td>
                            <td className="px-2 py-2">
                              <span className={`text-xs ${rowColor}`}>{formatBRLInt(row.volume)}</span>
                            </td>
                            <td className="px-2 py-2">
                              <span className={`text-xs ${rowColor}`}>{formatBRLInt(row.commission)}</span>
                            </td>
                          </tr>

                          {/* Drilldown pedidos */}
                          {isAreaExpanded && areaTransactions.map((t) => {
                            const isNeg = t.type === 'refund'
                            const tc    = isNeg ? 'text-[#F03D3E]' : 'text-[#505E65]'
                            return (
                              <tr
                                key={t.orderId}
                                className="border-b border-[#DDE2E5]/60 bg-[#F4F6FB]"
                              >
                                <td className="pl-12 pr-2 py-1.5">
                                  <div className="flex flex-col gap-0.5">
                                    <span className={`text-[10px] font-medium ${tc}`}>#{t.orderId}</span>
                                    <span className="text-[10px] text-[#88939D]">Conta {t.customerId}</span>
                                  </div>
                                </td>
                                <td className="px-2 py-1.5">
                                  <span className="text-[10px] text-[#88939D]">1</span>
                                </td>
                                <td className="px-2 py-1.5">
                                  <span className={`text-[10px] ${tc}`}>{formatBRLInt(t.volume)}</span>
                                </td>
                                <td className="px-2 py-1.5">
                                  <span className={`text-[10px] ${tc}`}>{formatBRLInt(t.commission)}</span>
                                </td>
                              </tr>
                            )
                          })}
                        </Fragment>
                      )
                    })}
                  </Fragment>
                )
              })}

              {/* Total */}
              {total && (
                <tr className="bg-[#E4F3E1] border-t-2 border-[#20512E]/30">
                  <td className="pl-3 pr-2 py-3">
                    <span className="text-xs font-bold text-[#236E39] uppercase tracking-wide">Total</span>
                  </td>
                  <td className="px-2 py-3" />
                  <td className="px-2 py-3">
                    <span className={`text-xs font-bold ${total.volume < 0 ? 'text-[#F03D3E]' : 'text-[#236E39]'}`}>
                      {formatBRLInt(total.volume)}
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <span className={`text-[15px] font-bold ${total.commission < 0 ? 'text-[#F03D3E]' : 'text-[#236E39]'}`}>
                      {formatBRLInt(total.commission)}
                    </span>
                  </td>
                </tr>
              )}
            </>
          )}
        </tbody>
      </table>
    </div>
  )
}
