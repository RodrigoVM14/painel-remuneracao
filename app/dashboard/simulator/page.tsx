'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Calculator } from 'lucide-react'
import { Header } from '@/components/Header'
import { useUser, useCommissionSummary } from '@/hooks/useCommissions'
import { simulate, getCurrentTier } from '@/utils/calculations'
import { formatBRL, formatPercent } from '@/utils/formatters'
import type { SimulationResult } from '@/types'
import { Skeleton } from '@/components/ui/skeleton'

function formatVolumeLabel(min: number, max: number | null): string {
  if (min === 0 && max) return `Até R$ ${(max / 1000).toFixed(0)}k`
  if (max === null) return `Acima de R$ ${(min / 1000).toFixed(0)}k`
  return `R$ ${(min / 1000).toFixed(0)}k – R$ ${(max / 1000).toFixed(0)}k`
}

export default function SimulatorPage() {
  const { data: user, isLoading: userLoading } = useUser()
  const { data: summary, isLoading: summaryLoading } = useCommissionSummary()
  const [inputValue, setInputValue] = useState('')
  const [result, setResult] = useState<SimulationResult | null>(null)

  function parseValue(raw: string): number {
    const cleaned = raw.replace(/[^\d,]/g, '').replace(',', '.')
    return parseFloat(cleaned) || 0
  }

  function handleSimulate() {
    if (!summary) return
    const additional = parseValue(inputValue)
    if (additional <= 0) return
    const res = simulate(summary.accumulated.totalVolume, additional, summary.tiers, summary.dsrRate)
    setResult(res)
  }

  const currentTier = summary
    ? getCurrentTier(summary.accumulated.totalVolume, summary.tiers)
    : null

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <Header userName={user?.name} storeName={user?.store} isLoading={userLoading} />

      <main className="px-4 md:px-6 py-6 max-w-2xl mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-sm hover:bg-[#F4F6FB] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#249B48]"
            aria-label="Voltar ao dashboard"
          >
            <ArrowLeft size={16} className="text-[#505E65]" />
          </Link>
          <h1 className="text-[24px] font-semibold text-[#333333]">Simulador de Vendas</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-6">
          {/* Situação atual */}
          <div>
            <h2 className="text-[17px] font-semibold text-[#333333] mb-4">Situação Atual</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                  Volume Atual
                </span>
                {summaryLoading ? (
                  <Skeleton className="h-5 w-28" />
                ) : (
                  <span className="text-sm font-semibold text-[#333333]">
                    {formatBRL(summary?.accumulated.totalVolume ?? 0)}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                  Faixa Atual
                </span>
                {summaryLoading ? (
                  <Skeleton className="h-5 w-32" />
                ) : currentTier ? (
                  <span className="text-sm font-semibold text-[#236E39]">
                    {formatVolumeLabel(currentTier.min, currentTier.max)} ({formatPercent(currentTier.rate)})
                  </span>
                ) : null}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                  Comissão Atual
                </span>
                {summaryLoading ? (
                  <Skeleton className="h-5 w-24" />
                ) : (
                  <span className="text-sm font-semibold text-[#333333]">
                    {formatBRL(summary?.accumulated.commissionWithoutDsr ?? 0)}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                  Com DSR
                </span>
                {summaryLoading ? (
                  <Skeleton className="h-8 w-32" />
                ) : (
                  <span className="text-[22px] font-bold text-[#236E39]">
                    {formatBRL(summary?.accumulated.commissionWithDsr ?? 0)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="h-px bg-[#DDE2E5]" />

          {/* Input */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[17px] font-semibold text-[#333333]">Simular Vendas Adicionais</h2>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="additionalVolume"
                className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]"
              >
                Quanto você pretende vender a mais?
              </label>
              <input
                id="additionalVolume"
                type="text"
                inputMode="numeric"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ex: 20.000"
                className="h-11 px-3 border border-[#505E65] rounded text-sm text-[#333333] placeholder:text-[#88939D] focus:outline-2 focus:outline-[#249B48] transition-colors duration-200"
                onKeyDown={(e) => e.key === 'Enter' && handleSimulate()}
              />
            </div>

            <button
              onClick={handleSimulate}
              disabled={summaryLoading || !inputValue}
              className="flex items-center justify-center gap-2 w-full h-11 bg-[#236E39] text-white rounded-full text-base font-bold hover:bg-[#105D38] transition-colors duration-200 disabled:bg-[#DDE2E5] disabled:text-[#88939D] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#249B48] focus-visible:outline-offset-2"
            >
              <Calculator size={16} aria-hidden="true" />
              Calcular Simulação
            </button>
          </div>

          {/* Resultado */}
          {result && (
            <>
              <div className="h-px bg-[#DDE2E5]" />
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65] mb-4">
                  Resultado da Simulação
                </h3>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center py-2 border-b border-[#DDE2E5]">
                    <span className="text-sm font-normal text-[#505E65]">Novo volume total</span>
                    <span className="text-sm font-semibold text-[#333333]">
                      {formatBRL(result.newVolume)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#DDE2E5]">
                    <span className="text-sm font-normal text-[#505E65]">Nova faixa</span>
                    <span className="text-sm font-semibold text-[#236E39]">
                      {formatVolumeLabel(result.newTier.min, result.newTier.max)} ({formatPercent(result.newTier.rate)})
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-[#DDE2E5]">
                    <span className="text-sm font-normal text-[#505E65]">Nova comissão</span>
                    <span className="text-sm font-semibold text-[#333333]">
                      {formatBRL(result.newCommission)}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline py-2">
                    <span className="text-sm font-semibold text-[#505E65]">Comissão com DSR</span>
                    <span className="text-[30px] font-bold text-[#236E39]">
                      {formatBRL(result.newCommissionWithDsr)}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
