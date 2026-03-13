'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { formatBRL, formatPercent } from '@/utils/formatters'

interface CFCardProps {
  actualVolume: number
  simVolume: number
  onSimVolumeChange: (v: number) => void
  onReset: () => void
  isSimulated: boolean
  commission: number
  cfRate: number
  isLoading?: boolean
}

function parseBRLInput(raw: string): number {
  const digits = raw.replace(/\D/g, '')
  return digits === '' ? 0 : parseInt(digits, 10)
}

function formatVolumeInput(v: number): string {
  if (v === 0) return ''
  return v.toLocaleString('pt-BR')
}

export function CFCard({
  actualVolume,
  simVolume,
  onSimVolumeChange,
  onReset,
  isSimulated,
  commission,
  cfRate,
  isLoading,
}: CFCardProps) {
  const [inputValue, setInputValue] = useState<string>(() => formatVolumeInput(actualVolume))

  // Sincroniza o input quando o volume externo muda (inclusive ao resetar)
  useEffect(() => {
    setInputValue(formatVolumeInput(simVolume))
  }, [simVolume])

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 border-l-4 border-[#DDE2E5]">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-4 w-14 rounded" />
        </div>
        <Skeleton className="h-10 w-full rounded-lg" />
        <Skeleton className="h-14 w-full rounded-xl" />
      </div>
    )
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value
    const num = parseBRLInput(raw)
    setInputValue(formatVolumeInput(num))
    onSimVolumeChange(num)
  }

  function handleReset() {
    onReset()
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 border-l-4 border-[#DDE2E5]">

      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[14px] font-semibold text-[#505E65] whitespace-nowrap">
          Venda atual cimento/ferro
        </h2>
        <span className="text-[10px] px-2 py-0.5 rounded bg-[#F4F6FB] text-[#505E65] font-semibold shrink-0">
          {formatPercent(cfRate)} fixo
        </span>
      </div>

      {/* Volume input */}
      <div className="flex items-center gap-2">
        <div className="flex items-center flex-1 bg-[#F4F6FB] border border-[#DDE2E5] rounded-lg px-3 py-2 gap-1.5">
          <span className="text-sm text-[#88939D] shrink-0">R$</span>
          <input
            type="text"
            inputMode="numeric"
            value={inputValue}
            onChange={handleChange}
            placeholder="0"
            className="flex-1 bg-transparent text-sm font-semibold text-[#333333] outline-none min-w-0"
            aria-label="Volume de vendas Cimento/Ferro"
          />
        </div>
        {isSimulated && (
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] text-[#88939D] hover:text-[#505E65] transition-colors shrink-0"
            aria-label="Resetar simulação"
          >
            <X size={11} aria-hidden="true" />
            Resetar
          </button>
        )}
      </div>

      {/* Commission box */}
      <div className="bg-[#E4F3E1] rounded-xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
            Comissão C/F
          </span>
          {isSimulated && (
            <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-white/60 text-[#505E65]">projeção</span>
          )}
        </div>
        <span className="text-[18px] font-bold text-[#236E39] leading-tight">
          {formatBRL(commission)}
        </span>
      </div>
    </div>
  )
}
