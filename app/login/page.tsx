'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [matricula, setMatricula] = useState('')
  const [senha, setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Simula autenticação — em produção, chamar API real
    await new Promise((r) => setTimeout(r, 800))
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F4F6FB] flex flex-col items-center justify-center px-6">
      {/* Logo / marca */}
      <div className="mb-10 text-center">
        <div className="w-16 h-16 bg-[#236E39] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
          <span className="text-white text-2xl font-bold">R$</span>
        </div>
        <h1 className="text-[24px] font-semibold text-[#333333]">Painel de Comissões</h1>
        <p className="text-sm font-normal text-[#505E65] mt-1">
          Acompanhe sua remuneração variável
        </p>
      </div>

      {/* Card de login */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm p-6">
        <form onSubmit={handleLogin} noValidate className="flex flex-col gap-4">
          {/* Matrícula */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="matricula"
              className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]"
            >
              Matrícula
            </label>
            <input
              id="matricula"
              type="text"
              autoComplete="username"
              value={matricula}
              onChange={(e) => setMatricula(e.target.value)}
              placeholder="Ex: 045123"
              required
              className="h-11 px-3 border border-[#505E65] rounded text-sm text-[#333333] placeholder:text-[#88939D] focus:outline-2 focus:outline-[#249B48] transition-colors duration-200"
            />
          </div>

          {/* Senha */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="senha"
              className="text-[11px] font-semibold uppercase tracking-[1.1px] text-[#505E65]"
            >
              Senha
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#88939D]">
                <Lock size={14} aria-hidden="true" />
              </div>
              <input
                id="senha"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                required
                className="h-11 w-full pl-9 pr-10 border border-[#505E65] rounded text-sm text-[#333333] placeholder:text-[#88939D] focus:outline-2 focus:outline-[#249B48] transition-colors duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#88939D] hover:text-[#505E65] transition-colors duration-200"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Botão entrar */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading || !matricula || !senha}
              className="w-full h-11 bg-[#236E39] text-white rounded-full text-base font-bold hover:bg-[#105D38] transition-colors duration-200 disabled:bg-[#DDE2E5] disabled:text-[#88939D] disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#249B48] focus-visible:outline-offset-2"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </div>
        </form>
      </div>

      <p className="text-xs text-[#88939D] mt-6 text-center">
        Problema para acessar? Fale com o RH da sua loja.
      </p>
    </div>
  )
}
