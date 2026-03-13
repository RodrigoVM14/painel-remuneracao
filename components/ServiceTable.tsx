'use client'

import { Fragment } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import type { Transaction } from '@/types'
import type { ServiceSection } from '@/utils/roleConfig'
import { formatBRLInt } from '@/utils/formatters'
import { Inbox } from 'lucide-react'

interface ServiceTableProps {
  title: string
  sections: ServiceSection[]
  transactions: Transaction[]
  isLoading?: boolean
  headerAction?: React.ReactNode
}

interface ServiceRow {
  area: string
  qty: number
  volume: number
  commission: number
}

interface SectionData {
  label: string
  rows: ServiceRow[]
  totalVolume: number
  totalCommission: number
}

function buildSections(transactions: Transaction[], sections: ServiceSection[]): SectionData[] {
  return sections.map((sec) => {
    const rows: ServiceRow[] = sec.areas.map((area) => {
      const txs = transactions.filter((t) => t.area === area)
      return {
        area,
        qty: txs.length,
        volume: txs.reduce((s, t) => s + t.volume, 0),
        commission: txs.reduce((s, t) => s + t.commission, 0),
      }
    })
    return {
      label: sec.label,
      rows,
      totalVolume: rows.reduce((s, r) => s + r.volume, 0),
      totalCommission: rows.reduce((s, r) => s + r.commission, 0),
    }
  })
}

export function ServiceTable({
  title,
  sections,
  transactions,
  isLoading,
  headerAction,
}: ServiceTableProps) {
  const sectionData = buildSections(transactions, sections)
  const totalVolume     = sectionData.reduce((s, sec) => s + sec.totalVolume, 0)
  const totalCommission = sectionData.reduce((s, sec) => s + sec.totalCommission, 0)
  const hasData = transactions.length > 0

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-4 border-b border-[#DDE2E5] flex items-center justify-between gap-4">
        <h2 className="text-[17px] font-semibold text-[#333333] shrink-0">{title}</h2>
        {headerAction && <div className="flex justify-end">{headerAction}</div>}
      </div>

      <table className="w-full" aria-label={title}>
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr className="border-b border-[#DDE2E5]">
            <th scope="col" className="py-2.5 pl-3 pr-2 text-left text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65]">Serviço</th>
            <th scope="col" className="py-2.5 px-2 text-left text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65]">Qtd.</th>
            <th scope="col" className="py-2.5 px-2 text-left text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65]">Venda</th>
            <th scope="col" className="py-2.5 px-2 text-left text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65]">Comissão</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-[#DDE2E5]">
                {Array.from({ length: 4 }).map((_, j) => (
                  <td key={j} className="px-2 py-2.5">
                    <Skeleton className="h-3 w-12" />
                  </td>
                ))}
              </tr>
            ))
          ) : !hasData ? (
            <tr>
              <td colSpan={4} className="px-4 py-8 text-center">
                <div className="flex flex-col items-center gap-2 text-[#88939D]">
                  <Inbox size={22} aria-hidden="true" />
                  <span className="text-xs font-medium">Nenhum serviço registrado</span>
                </div>
              </td>
            </tr>
          ) : (
            <>
              {sectionData.map((sec) => (
                <Fragment key={sec.label}>
                  {/* Section header row */}
                  <tr className="bg-[#F4F6FB] border-b border-[#DDE2E5]">
                    <td colSpan={4} className="pl-3 pr-2 py-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[1px] text-[#505E65]">
                        {sec.label}
                      </span>
                    </td>
                  </tr>

                  {/* Service rows */}
                  {sec.rows.map((row) => (
                    <tr key={row.area} className="border-b border-[#DDE2E5]">
                      <td className="pl-5 pr-2 py-2.5">
                        <span className="text-xs text-[#333333]">{row.area}</span>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className="text-xs text-[#505E65]">{row.qty === 0 ? '—' : row.qty}</span>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className="text-xs text-[#505E65]">
                          {row.qty === 0 ? '—' : formatBRLInt(row.volume)}
                        </span>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className={`text-xs ${row.commission < 0 ? 'text-[#F03D3E]' : 'text-[#333333]'}`}>
                          {row.qty === 0 ? '—' : formatBRLInt(row.commission)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}

              {/* Total */}
              <tr className="bg-[#E4F3E1] border-t-2 border-[#20512E]/30">
                <td className="pl-3 pr-2 py-3">
                  <span className="text-xs font-bold text-[#236E39] uppercase tracking-wide">Total</span>
                </td>
                <td className="px-2 py-3" />
                <td className="px-2 py-3">
                  <span className="text-[13px] font-bold text-[#236E39]">
                    {formatBRLInt(totalVolume)}
                  </span>
                </td>
                <td className="px-2 py-3">
                  <span className={`text-[15px] font-bold ${totalCommission < 0 ? 'text-[#F03D3E]' : 'text-[#236E39]'}`}>
                    {formatBRLInt(totalCommission)}
                  </span>
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </div>
  )
}
