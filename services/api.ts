import type { User, CommissionSummary, TransactionsResponse, SellerData, StoreOverview } from '@/types'
import { mockUser, mockSummary, mockTransactions, mockManager, allEmployees, mockStoreOverview } from '@/data/mock'

// Simula latência de API real
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchUser(): Promise<User> {
  await delay(300)
  return mockUser
}

export async function fetchCommissionSummary(): Promise<CommissionSummary> {
  await delay(500)
  return mockSummary
}

export async function fetchTransactions(): Promise<TransactionsResponse> {
  await delay(400)
  return { items: mockTransactions }
}

export async function fetchManagerData(): Promise<{ manager: User; sellers: SellerData[]; overview: StoreOverview }> {
  await delay(500)
  const overview: StoreOverview = {
    ...mockStoreOverview,
    sellersCount: allEmployees.length,
  }
  return { manager: mockManager, sellers: allEmployees, overview }
}
