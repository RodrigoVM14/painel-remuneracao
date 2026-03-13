import { useQuery } from '@tanstack/react-query'
import { fetchUser, fetchCommissionSummary } from '@/services/api'

export function useUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: fetchUser,
  })
}

export function useCommissionSummary() {
  return useQuery({
    queryKey: ['commissions', 'summary'],
    queryFn: fetchCommissionSummary,
  })
}
