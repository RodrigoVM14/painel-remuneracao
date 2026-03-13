import { useQuery } from '@tanstack/react-query'
import { fetchManagerData } from '@/services/api'

export function useManagerData() {
  return useQuery({
    queryKey: ['manager', 'data'],
    queryFn: fetchManagerData,
    staleTime: 5 * 60 * 1000,
  })
}
