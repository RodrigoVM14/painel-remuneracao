'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Header } from '@/components/Header'
import { useUser } from '@/hooks/useCommissions'

export default function SettingsPage() {
  const { data: user, isLoading } = useUser()

  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      <Header userName={user?.name} storeName={user?.store} isLoading={isLoading} />

      <main className="px-4 md:px-6 py-6 max-w-2xl mx-auto flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-sm hover:bg-[#F4F6FB] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#249B48]"
            aria-label="Voltar ao dashboard"
          >
            <ArrowLeft size={16} className="text-[#505E65]" />
          </Link>
          <h1 className="text-[24px] font-semibold text-[#333333]">Configurações</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-[17px] font-semibold text-[#333333] mb-4">Seus Dados</h2>
          <div className="flex flex-col gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                Nome
              </span>
              <p className="text-sm font-normal text-[#333333] mt-1">{user?.name ?? '—'}</p>
            </div>
            <div className="h-px bg-[#DDE2E5]" />
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]">
                Loja
              </span>
              <p className="text-sm font-normal text-[#333333] mt-1">{user?.store ?? '—'}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
