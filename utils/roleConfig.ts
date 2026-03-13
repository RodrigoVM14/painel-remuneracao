export interface ServiceSection {
  label: string
  areas: string[]
}

export const CAIXA_SECTIONS: ServiceSection[] = [
  {
    label: 'Serviços',
    areas: [
      'Encargos EP',
      'Produção',
      'Liquidação Antecipada',
      'Cartão',
      'Seguros',
      'Quero prêmio',
      'Casa protegida',
      'Devolução',
    ],
  },
  {
    label: 'Gratificação Parcelamento',
    areas: ['Adesão Parcelamento'],
  },
]

export const AUXILIAR_SECTIONS: ServiceSection[] = [
  {
    label: 'Serviços',
    areas: ['Encargos EP', 'Produção', 'Devolução', 'Cartão'],
  },
]
