export type UserRole = 'seller' | 'manager' | 'caixa' | 'auxiliar'

export interface User {
  id: string
  name: string
  store: string
  role: UserRole
}

export interface Tier {
  min: number
  max: number | null
  rate: number
}

export interface Accumulated {
  totalVolume: number
  commissionWithoutDsr: number
  commissionWithDsr: number
}

export interface CommissionSummary {
  period: string
  dsrRate: number
  cfRate: number         // taxa fixa Cimento/Ferro (ex: 0.005 = 0.5%)
  tiers: Tier[]
  accumulated: Accumulated
}

export type Area =
  | 'Eletro'
  | 'Móveis'
  | 'Construção'
  | 'Decoração'
  | 'Estilo de vida'
  | 'Encargos EP'
  | 'Encargos CDC (juros)'
  | 'Garantia'
  | 'Cartão'
  | 'Seguro celular'
  | 'SPP'
  | 'Quero prêmio'
  | 'Casa protegida'
  | 'Cimento/Ferro'
  // Caixa / Auxiliar Operacional
  | 'Produção'
  | 'Liquidação Antecipada'
  | 'Seguros'
  | 'Devolução'
  | 'Adesão Parcelamento'
  | 'Gratificação Parcelamento'

export type PaymentMethod = 'avista' | 'cartaoQQ' | 'outros'

export interface Transaction {
  date: string
  type: 'sale' | 'refund'
  area: Area
  volume: number
  commission: number
  orderId: string
  customerId: string
  paymentMethod: PaymentMethod
}

export interface TransactionsResponse {
  items: Transaction[]
}

export interface TierWithPotential extends Tier {
  potentialEarnings: number
  isCurrent: boolean
}

export interface SimulationResult {
  newVolume: number
  newTier: Tier
  newCommission: number
  newCommissionWithDsr: number
}

// CF simulation is separate (CF doesn't affect tier progression)
export interface CFSimulationResult {
  volume: number
  commission: number
  commissionWithDsr: number
}

export interface BreakdownRow {
  area: string
  quantity: number
  volume: number
  commission: number
  commissionWithDsr: number
  isRefund: boolean
}

export interface BreakdownGroup {
  label: string
  volume: number
  commission: number
  commissionWithDsr: number
  rows: BreakdownRow[]
  isRefund: boolean
}

export interface SellerData {
  user: User
  summary: CommissionSummary
  transactions: Transaction[]
}

export interface StoreOverview {
  totalVolume: number
  totalCommission: number
  totalCommissionWithDsr: number
  sellersCount: number
  topSeller: { name: string; commission: number }
}
