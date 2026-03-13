'use client'

import { Download } from 'lucide-react'
import type { Transaction } from '@/types'
import { formatDate, formatBRL } from '@/utils/formatters'
import { calcCommissionWithDsr } from '@/utils/calculations'

interface ExportButtonProps {
  transactions: Transaction[]
  dsrRate: number
  disabled?: boolean
}

export function ExportButton({ transactions, dsrRate, disabled }: ExportButtonProps) {
  async function handleExport() {
    const { utils, writeFile } = await import('xlsx')

    const rows = transactions.map((t) => ({
      Data: formatDate(t.date),
      Tipo: t.type === 'sale' ? 'Venda' : 'Devolução',
      Área: t.area,
      Volume: t.volume,
      'Comissão': t.commission,
      'Comissão com DSR': calcCommissionWithDsr(t.commission, dsrRate),
    }))

    const ws = utils.json_to_sheet(rows)
    const wb = utils.book_new()
    utils.book_append_sheet(wb, ws, 'Comissões')
    writeFile(wb, `comissoes-${new Date().toISOString().split('T')[0]}.xlsx`)
  }

  return (
    <button
      onClick={handleExport}
      disabled={disabled}
      aria-label="Exportar dados de comissões para Excel"
      className="flex items-center gap-2 border border-[#236E39] text-[#236E39] rounded-full px-5 h-11 text-base font-bold hover:bg-[#EFF7EE] transition-colors duration-200 disabled:border-[#DDE2E5] disabled:text-[#88939D] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#249B48] focus-visible:outline-offset-2"
    >
      <Download size={16} aria-hidden="true" />
      Exportar Excel
    </button>
  )
}
