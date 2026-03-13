import Image from 'next/image'
import { Skeleton } from '@/components/ui/skeleton'
import { User } from 'lucide-react'

interface HeaderProps {
  userName?: string
  storeName?: string
  isLoading?: boolean
}

export function Header({ userName, isLoading }: HeaderProps) {
  return (
    <header className="bg-[#236E39] px-5 py-2.5 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2.5">
        <Image
          src="/logo_qq.png"
          alt="QQ Pag"
          width={28}
          height={28}
          className="object-contain"
          priority
        />
        <h1 className="text-white text-[15px] font-semibold tracking-tight">
          Painel de Comissões
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <User size={14} className="text-white/70 shrink-0" aria-hidden="true" />
        {isLoading ? (
          <Skeleton className="h-4 w-28 bg-white/20" />
        ) : (
          <p className="text-white text-sm font-medium leading-none">{userName}</p>
        )}
      </div>
    </header>
  )
}
