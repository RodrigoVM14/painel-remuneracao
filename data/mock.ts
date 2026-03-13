import type { User, CommissionSummary, Transaction, SellerData, StoreOverview } from '@/types'

// Data simulada de 'hoje' para fins de mock (tendência usa essa data)
export const MOCK_TODAY = new Date('2026-03-22')

// ─── Usuário vendedor (sessão atual) ────────────────────────────────────────
export const mockUser: User = {
  id: 'u_123',
  name: 'João Silva',
  store: 'Loja 045 - Porto Alegre',
  role: 'seller',
}

// ─── Usuário gerente ─────────────────────────────────────────────────────────
export const mockManager: User = {
  id: 'm_001',
  name: 'Ana Gerente',
  store: 'Loja 045 - Porto Alegre',
  role: 'manager',
}

// ─── Tabela de comissões ─────────────────────────────────────────────────────
const defaultTiers: CommissionSummary['tiers'] = [
  { min: 0,      max: 100000, rate: 0.019 },
  { min: 100000, max: 150000, rate: 0.02  },
  { min: 150000, max: 200000, rate: 0.021 },
  { min: 200000, max: 250000, rate: 0.022 },
  { min: 250000, max: 300000, rate: 0.023 },
  { min: 300000, max: null,   rate: 0.024 },
]
const DSR     = 0.22
const CF_RATE = 0.005   // 0,5% fixo para Cimento/Ferro

export const mockSummary: CommissionSummary = {
  period: '2026-03',
  dsrRate: DSR,
  cfRate: CF_RATE,
  tiers: defaultTiers,
  accumulated: {
    totalVolume: 140000,
    commissionWithoutDsr: 2800,
    commissionWithDsr: 3416,
  },
}

// ─── Transações do João Silva ────────────────────────────────────────────────
export const mockTransactions: Transaction[] = [
  // ── Hoje — 2026-03-05 (dados conforme mockup) ───────────────────────────
  { date: '2026-03-05', type: 'sale',   area: 'Construção',           volume:  1500, commission:  30,   orderId: '100000100', customerId: '1234567', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Construção',           volume:  1500, commission:  30,   orderId: '100000101', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Eletro',               volume:  2000, commission:  40,   orderId: '100000102', customerId: '3456789', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Eletro',               volume:  1000, commission:  20,   orderId: '100000103', customerId: '4567890', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Móveis',               volume:   700, commission:  14,   orderId: '100000104', customerId: '5678901', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Encargos EP',          volume:  1150, commission:  23,   orderId: '100000105', customerId: '6789012', paymentMethod: 'outros'   },
  { date: '2026-03-05', type: 'sale',   area: 'Encargos CDC (juros)', volume:  1900, commission:  38,   orderId: '100000106', customerId: '7890123', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Garantia',             volume:   250, commission:   5,   orderId: '100000107', customerId: '8901234', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Cimento/Ferro',        volume:  3200, commission:  16,   orderId: '100000108', customerId: '9012345', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Cimento/Ferro',        volume:  1800, commission:   9,   orderId: '100000109', customerId: '1234567', paymentMethod: 'outros'   },
  { date: '2026-03-05', type: 'refund', area: 'Eletro',               volume: -1000, commission: -20,   orderId: '100000110', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'refund', area: 'Móveis',               volume:  -350, commission:  -7,   orderId: '100000111', customerId: '5678901', paymentMethod: 'avista'   },

  // ── 2026-03-04 ──────────────────────────────────────────────────────────
  { date: '2026-03-04', type: 'sale',   area: 'Eletro',               volume:  5500, commission: 110,   orderId: '100000001', customerId: '1234567', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'sale',   area: 'Eletro',               volume:  3000, commission:  60,   orderId: '100000002', customerId: '2345678', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'sale',   area: 'Móveis',               volume:  5200, commission: 104,   orderId: '100000003', customerId: '3456789', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'sale',   area: 'Construção',           volume:  3800, commission:  76,   orderId: '100000004', customerId: '4567890', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'sale',   area: 'Construção',           volume:  2500, commission:  50,   orderId: '100000005', customerId: '5678901', paymentMethod: 'outros'   },
  { date: '2026-03-04', type: 'sale',   area: 'Encargos EP',          volume:  1800, commission:  36,   orderId: '100000006', customerId: '6789012', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'sale',   area: 'Garantia',             volume:   500, commission:  10,   orderId: '100000007', customerId: '7890123', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'sale',   area: 'Cimento/Ferro',        volume:  4500, commission:  22.5, orderId: '100000008', customerId: '8901234', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'refund', area: 'Eletro',               volume: -1500, commission: -28.5, orderId: '100000009', customerId: '9012345', paymentMethod: 'cartaoQQ' },

  // ── 2026-03-03 ──────────────────────────────────────────────────────────
  { date: '2026-03-03', type: 'sale',   area: 'Eletro',               volume:  7200, commission: 144,   orderId: '100000010', customerId: '1234567', paymentMethod: 'avista'   },
  { date: '2026-03-03', type: 'sale',   area: 'Eletro',               volume:  2800, commission:  56,   orderId: '100000011', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-03', type: 'sale',   area: 'Móveis',               volume:  4100, commission:  82,   orderId: '100000012', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-03', type: 'sale',   area: 'Construção',           volume:  5000, commission: 100,   orderId: '100000013', customerId: '3456789', paymentMethod: 'avista'   },
  { date: '2026-03-03', type: 'sale',   area: 'Encargos CDC (juros)', volume:  2200, commission:  44,   orderId: '100000014', customerId: '4567890', paymentMethod: 'outros'   },
  { date: '2026-03-03', type: 'sale',   area: 'Cimento/Ferro',        volume:  3200, commission:  16,   orderId: '100000015', customerId: '5678901', paymentMethod: 'avista'   },
  { date: '2026-03-03', type: 'refund', area: 'Móveis',               volume:  -800, commission: -16,   orderId: '100000016', customerId: '6789012', paymentMethod: 'avista'   },

  // ── 2026-03-02 ──────────────────────────────────────────────────────────
  { date: '2026-03-02', type: 'sale',   area: 'Eletro',               volume:  9000, commission: 180,   orderId: '100000017', customerId: '7890123', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-02', type: 'sale',   area: 'Móveis',               volume:  4200, commission:  84,   orderId: '100000018', customerId: '1234567', paymentMethod: 'avista'   },
  { date: '2026-03-02', type: 'sale',   area: 'Móveis',               volume:  2300, commission:  46,   orderId: '100000019', customerId: '8901234', paymentMethod: 'outros'   },
  { date: '2026-03-02', type: 'sale',   area: 'Construção',           volume:  4800, commission:  96,   orderId: '100000020', customerId: '2345678', paymentMethod: 'avista'   },
  { date: '2026-03-02', type: 'sale',   area: 'Garantia',             volume:   800, commission:  16,   orderId: '100000021', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-02', type: 'sale',   area: 'Cimento/Ferro',        volume:  5000, commission:  25,   orderId: '100000022', customerId: '4567890', paymentMethod: 'avista'   },

  // ── 2026-03-01 ──────────────────────────────────────────────────────────
  { date: '2026-03-01', type: 'sale',   area: 'Eletro',               volume:  5500, commission: 110,   orderId: '100000023', customerId: '5678901', paymentMethod: 'avista'   },
  { date: '2026-03-01', type: 'sale',   area: 'Móveis',               volume:  3800, commission:  76,   orderId: '100000024', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-01', type: 'sale',   area: 'Construção',           volume:  6200, commission: 124,   orderId: '100000025', customerId: '7890123', paymentMethod: 'avista'   },
  { date: '2026-03-01', type: 'sale',   area: 'Encargos EP',          volume:  1400, commission:  28,   orderId: '100000026', customerId: '8901234', paymentMethod: 'outros'   },
  { date: '2026-03-01', type: 'sale',   area: 'Cimento/Ferro',        volume:  2800, commission:  14,   orderId: '100000027', customerId: '9012345', paymentMethod: 'avista'   },
  { date: '2026-03-01', type: 'refund', area: 'Construção',           volume: -2000, commission: -38,   orderId: '100000028', customerId: '1234567', paymentMethod: 'avista'   },


  // ── 2026-03-06 até 2026-03-20 (dias de trabalho) ───────────────────────────
  { date: '2026-03-06', type: 'sale', area: 'Eletro', volume: 3500, commission: 70, orderId: '100000200', customerId: '1234567', paymentMethod: 'avista' },
  { date: '2026-03-06', type: 'sale', area: 'Móveis', volume: 1800, commission: 36, orderId: '100000201', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-06', type: 'sale', area: 'Garantia', volume: 700, commission: 14, orderId: '100000202', customerId: '3456789', paymentMethod: 'outros' },
  { date: '2026-03-09', type: 'sale', area: 'Eletro', volume: 3200, commission: 64, orderId: '100000203', customerId: '4567890', paymentMethod: 'avista' },
  { date: '2026-03-09', type: 'sale', area: 'Construção', volume: 2300, commission: 46, orderId: '100000204', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-09', type: 'sale', area: 'Cimento/Ferro', volume: 2500, commission: 12.5, orderId: '100000205', customerId: '6789012', paymentMethod: 'outros' },
  { date: '2026-03-10', type: 'sale', area: 'Eletro', volume: 2800, commission: 56, orderId: '100000206', customerId: '7890123', paymentMethod: 'avista' },
  { date: '2026-03-10', type: 'sale', area: 'Móveis', volume: 1500, commission: 30, orderId: '100000207', customerId: '8901234', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-10', type: 'sale', area: 'Encargos EP', volume: 700, commission: 14, orderId: '100000208', customerId: '9012345', paymentMethod: 'outros' },
  { date: '2026-03-11', type: 'sale', area: 'Eletro', volume: 4200, commission: 84, orderId: '100000209', customerId: '1234567', paymentMethod: 'avista' },
  { date: '2026-03-11', type: 'sale', area: 'Construção', volume: 1500, commission: 30, orderId: '100000210', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-11', type: 'refund', area: 'Eletro', volume: -700, commission: -14, orderId: '100000211', customerId: '3456789', paymentMethod: 'outros' },
  { date: '2026-03-12', type: 'sale', area: 'Eletro', volume: 2600, commission: 52, orderId: '100000212', customerId: '4567890', paymentMethod: 'avista' },
  { date: '2026-03-12', type: 'sale', area: 'Móveis', volume: 3500, commission: 70, orderId: '100000213', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-12', type: 'refund', area: 'Eletro', volume: -600, commission: -12, orderId: '100000214', customerId: '6789012', paymentMethod: 'outros' },
  { date: '2026-03-12', type: 'sale', area: 'Cimento/Ferro', volume: 3200, commission: 16, orderId: '100000215', customerId: '7890123', paymentMethod: 'avista' },
  { date: '2026-03-13', type: 'sale', area: 'Eletro', volume: 2000, commission: 40, orderId: '100000216', customerId: '8901234', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-13', type: 'sale', area: 'Móveis', volume: 1500, commission: 30, orderId: '100000217', customerId: '9012345', paymentMethod: 'outros' },
  { date: '2026-03-13', type: 'sale', area: 'Encargos CDC (juros)', volume: 1000, commission: 20, orderId: '100000218', customerId: '1234567', paymentMethod: 'avista' },
  { date: '2026-03-16', type: 'sale', area: 'Eletro', volume: 2800, commission: 56, orderId: '100000219', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-16', type: 'sale', area: 'Construção', volume: 1700, commission: 34, orderId: '100000220', customerId: '3456789', paymentMethod: 'outros' },
  { date: '2026-03-16', type: 'sale', area: 'Cimento/Ferro', volume: 2000, commission: 10, orderId: '100000221', customerId: '4567890', paymentMethod: 'avista' },
  { date: '2026-03-17', type: 'sale', area: 'Eletro', volume: 1800, commission: 36, orderId: '100000222', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-17', type: 'sale', area: 'Móveis', volume: 1200, commission: 24, orderId: '100000223', customerId: '6789012', paymentMethod: 'outros' },
  { date: '2026-03-17', type: 'sale', area: 'Garantia', volume: 1000, commission: 20, orderId: '100000224', customerId: '7890123', paymentMethod: 'avista' },
  { date: '2026-03-18', type: 'sale', area: 'Eletro', volume: 3800, commission: 76, orderId: '100000225', customerId: '8901234', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-18', type: 'sale', area: 'Construção', volume: 2500, commission: 50, orderId: '100000226', customerId: '9012345', paymentMethod: 'outros' },
  { date: '2026-03-18', type: 'refund', area: 'Móveis', volume: -800, commission: -16, orderId: '100000227', customerId: '1234567', paymentMethod: 'avista' },
  { date: '2026-03-18', type: 'sale', area: 'Cimento/Ferro', volume: 2800, commission: 14, orderId: '100000228', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-19', type: 'sale', area: 'Eletro', volume: 2400, commission: 48, orderId: '100000229', customerId: '3456789', paymentMethod: 'outros' },
  { date: '2026-03-19', type: 'sale', area: 'Móveis', volume: 1500, commission: 30, orderId: '100000230', customerId: '4567890', paymentMethod: 'avista' },
  { date: '2026-03-19', type: 'sale', area: 'Encargos EP', volume: 650, commission: 13, orderId: '100000231', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-20', type: 'sale', area: 'Eletro', volume: 2200, commission: 44, orderId: '100000232', customerId: '6789012', paymentMethod: 'outros' },
  { date: '2026-03-20', type: 'sale', area: 'Construção', volume: 1800, commission: 36, orderId: '100000233', customerId: '7890123', paymentMethod: 'avista' },

  // ── 2026-02-28 ──────────────────────────────────────────────────────────
  { date: '2026-02-28', type: 'sale',   area: 'Eletro',               volume: 11000, commission: 209,   orderId: '100000029', customerId: '2345678', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-28', type: 'sale',   area: 'Eletro',               volume:  3500, commission:  66.5, orderId: '100000030', customerId: '3456789', paymentMethod: 'outros'   },
  { date: '2026-02-28', type: 'sale',   area: 'Móveis',               volume:  7500, commission: 142.5, orderId: '100000031', customerId: '4567890', paymentMethod: 'avista'   },
  { date: '2026-02-28', type: 'sale',   area: 'Construção',           volume:  8200, commission: 155.8, orderId: '100000032', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-28', type: 'sale',   area: 'Encargos EP',          volume:  2500, commission:  47.5, orderId: '100000033', customerId: '6789012', paymentMethod: 'outros'   },
  { date: '2026-02-28', type: 'sale',   area: 'Cimento/Ferro',        volume:  4000, commission:  20,   orderId: '100000034', customerId: '7890123', paymentMethod: 'avista'   },
  { date: '2026-02-28', type: 'refund', area: 'Eletro',               volume: -3000, commission: -57,   orderId: '100000035', customerId: '8901234', paymentMethod: 'cartaoQQ' },

  // ── 2026-02-27 ──────────────────────────────────────────────────────────
  { date: '2026-02-27', type: 'sale',   area: 'Eletro',               volume:  6800, commission: 129.2, orderId: '100000036', customerId: '9012345', paymentMethod: 'avista'   },
  { date: '2026-02-27', type: 'sale',   area: 'Móveis',               volume:  4500, commission:  85.5, orderId: '100000037', customerId: '1234567', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-27', type: 'sale',   area: 'Construção',           volume:  5500, commission: 104.5, orderId: '100000038', customerId: '2345678', paymentMethod: 'avista'   },
  { date: '2026-02-27', type: 'sale',   area: 'Encargos CDC (juros)', volume:  3000, commission:  57,   orderId: '100000039', customerId: '3456789', paymentMethod: 'outros'   },
  { date: '2026-02-27', type: 'sale',   area: 'Cimento/Ferro',        volume:  3200, commission:  16,   orderId: '100000040', customerId: '4567890', paymentMethod: 'avista'   },

  // ── 2026-02-26 ──────────────────────────────────────────────────────────
  { date: '2026-02-26', type: 'sale',   area: 'Eletro',               volume: 13000, commission: 247,   orderId: '100000041', customerId: '5678901', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-26', type: 'sale',   area: 'Móveis',               volume:  9000, commission: 171,   orderId: '100000042', customerId: '6789012', paymentMethod: 'avista'   },
  { date: '2026-02-26', type: 'sale',   area: 'Construção',           volume:  7800, commission: 148.2, orderId: '100000043', customerId: '7890123', paymentMethod: 'outros'   },
  { date: '2026-02-26', type: 'sale',   area: 'Garantia',             volume:  1200, commission:  22.8, orderId: '100000044', customerId: '8901234', paymentMethod: 'avista'   },
  { date: '2026-02-26', type: 'sale',   area: 'Cimento/Ferro',        volume:  5500, commission:  27.5, orderId: '100000045', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-26', type: 'refund', area: 'Cimento/Ferro',        volume: -1200, commission:  -6,   orderId: '100000046', customerId: '1234567', paymentMethod: 'avista'   },

  // ── 2026-02-25 ──────────────────────────────────────────────────────────
  { date: '2026-02-25', type: 'sale',   area: 'Eletro',               volume:  8000, commission: 152,   orderId: '100000047', customerId: '2345678', paymentMethod: 'avista'   },
  { date: '2026-02-25', type: 'sale',   area: 'Móveis',               volume:  5500, commission: 104.5, orderId: '100000048', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-25', type: 'sale',   area: 'Construção',           volume:  6000, commission: 114,   orderId: '100000049', customerId: '4567890', paymentMethod: 'avista'   },
  { date: '2026-02-25', type: 'sale',   area: 'Cimento/Ferro',        volume:  6000, commission:  30,   orderId: '100000050', customerId: '5678901', paymentMethod: 'outros'   },

  // ── 2026-02-24 ──────────────────────────────────────────────────────────
  { date: '2026-02-24', type: 'sale',   area: 'Eletro',               volume:  7500, commission: 142.5, orderId: '100000051', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-24', type: 'sale',   area: 'Móveis',               volume:  4800, commission:  91.2, orderId: '100000052', customerId: '7890123', paymentMethod: 'avista'   },
  { date: '2026-02-24', type: 'sale',   area: 'Construção',           volume:  5200, commission:  98.8, orderId: '100000053', customerId: '8901234', paymentMethod: 'outros'   },
  { date: '2026-02-24', type: 'sale',   area: 'Encargos EP',          volume:  1800, commission:  34.2, orderId: '100000054', customerId: '9012345', paymentMethod: 'avista'   },
  { date: '2026-02-24', type: 'sale',   area: 'Cimento/Ferro',        volume:  3800, commission:  19,   orderId: '100000055', customerId: '1234567', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-24', type: 'refund', area: 'Móveis',               volume: -1800, commission: -34.2, orderId: '100000056', customerId: '2345678', paymentMethod: 'avista'   },
]

// ─── Vendedores da loja (para o gerente) ────────────────────────────────────
const seller1Transactions: Transaction[] = [
  { date: '2026-03-05', type: 'sale',   area: 'Eletro',               volume: 12000, commission: 240,   orderId: '200000001', customerId: '1111001', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Móveis',               volume:  8500, commission: 170,   orderId: '200000002', customerId: '1111002', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Cimento/Ferro',        volume:  6000, commission:  30,   orderId: '200000003', customerId: '1111003', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Construção',           volume:  7200, commission: 144,   orderId: '200000004', customerId: '1111004', paymentMethod: 'outros'   },
  { date: '2026-03-04', type: 'sale',   area: 'Eletro',               volume: 15000, commission: 300,   orderId: '200000005', customerId: '1111001', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'sale',   area: 'Móveis',               volume:  9000, commission: 180,   orderId: '200000006', customerId: '1111005', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'sale',   area: 'Cimento/Ferro',        volume:  8000, commission:  40,   orderId: '200000007', customerId: '1111006', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'refund', area: 'Eletro',               volume: -2000, commission: -38,   orderId: '200000008', customerId: '1111001', paymentMethod: 'cartaoQQ' },

  // extra March
  { date: '2026-03-06', type: 'sale', area: 'Eletro', volume: 14000, commission: 280, orderId: '200000100', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-06', type: 'sale', area: 'Móveis', volume: 8000, commission: 160, orderId: '200000101', customerId: '4567890', paymentMethod: 'outros' },
  { date: '2026-03-06', type: 'sale', area: 'Construção', volume: 4500, commission: 90, orderId: '200000102', customerId: '5678901', paymentMethod: 'avista' },
  { date: '2026-03-09', type: 'sale', area: 'Eletro', volume: 18000, commission: 360, orderId: '200000103', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-09', type: 'sale', area: 'Móveis', volume: 6500, commission: 130, orderId: '200000104', customerId: '7890123', paymentMethod: 'outros' },
  { date: '2026-03-09', type: 'sale', area: 'Cimento/Ferro', volume: 5000, commission: 25, orderId: '200000105', customerId: '8901234', paymentMethod: 'avista' },
  { date: '2026-03-10', type: 'sale', area: 'Eletro', volume: 13000, commission: 260, orderId: '200000106', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-10', type: 'sale', area: 'Construção', volume: 7000, commission: 140, orderId: '200000107', customerId: '1234567', paymentMethod: 'outros' },
  { date: '2026-03-10', type: 'refund', area: 'Eletro', volume: -2000, commission: -40, orderId: '200000108', customerId: '2345678', paymentMethod: 'avista' },
  { date: '2026-03-12', type: 'sale', area: 'Eletro', volume: 20000, commission: 400, orderId: '200000109', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-12', type: 'sale', area: 'Móveis', volume: 9500, commission: 190, orderId: '200000110', customerId: '4567890', paymentMethod: 'outros' },
  { date: '2026-03-12', type: 'sale', area: 'Cimento/Ferro', volume: 4000, commission: 20, orderId: '200000111', customerId: '5678901', paymentMethod: 'avista' },
  { date: '2026-03-16', type: 'sale', area: 'Eletro', volume: 16000, commission: 320, orderId: '200000112', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-16', type: 'sale', area: 'Construção', volume: 7500, commission: 150, orderId: '200000113', customerId: '7890123', paymentMethod: 'outros' },
  { date: '2026-03-18', type: 'sale', area: 'Eletro', volume: 19000, commission: 380, orderId: '200000114', customerId: '8901234', paymentMethod: 'avista' },
  { date: '2026-03-18', type: 'sale', area: 'Móveis', volume: 11000, commission: 220, orderId: '200000115', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-18', type: 'refund', area: 'Construção', volume: -3000, commission: -60, orderId: '200000116', customerId: '1234567', paymentMethod: 'outros' },
  { date: '2026-03-18', type: 'sale', area: 'Cimento/Ferro', volume: 6000, commission: 30, orderId: '200000117', customerId: '2345678', paymentMethod: 'avista' },
  { date: '2026-03-20', type: 'sale', area: 'Eletro', volume: 15000, commission: 300, orderId: '200000118', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-20', type: 'sale', area: 'Móveis', volume: 8000, commission: 160, orderId: '200000119', customerId: '4567890', paymentMethod: 'outros' },
  { date: '2026-03-20', type: 'sale', area: 'Garantia', volume: 1500, commission: 30, orderId: '200000120', customerId: '5678901', paymentMethod: 'avista' },
  { date: '2026-02-28', type: 'sale',   area: 'Eletro',               volume: 18000, commission: 342,   orderId: '200000009', customerId: '1111002', paymentMethod: 'avista'   },
  { date: '2026-02-28', type: 'sale',   area: 'Móveis',               volume: 11000, commission: 209,   orderId: '200000010', customerId: '1111003', paymentMethod: 'cartaoQQ' },
  { date: '2026-02-28', type: 'sale',   area: 'Construção',           volume:  9500, commission: 180.5, orderId: '200000011', customerId: '1111004', paymentMethod: 'outros'   },
]

const seller2Transactions: Transaction[] = [
  { date: '2026-03-05', type: 'sale',   area: 'Eletro',               volume:  5500, commission: 104.5, orderId: '300000001', customerId: '2222001', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Móveis',               volume:  3200, commission:  60.8, orderId: '300000002', customerId: '2222002', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Cimento/Ferro',        volume:  2000, commission:  10,   orderId: '300000003', customerId: '2222003', paymentMethod: 'outros'   },
  { date: '2026-03-04', type: 'sale',   area: 'Eletro',               volume:  6200, commission: 117.8, orderId: '300000004', customerId: '2222001', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'refund', area: 'Eletro',               volume:  -800, commission: -15.2, orderId: '300000005', customerId: '2222002', paymentMethod: 'avista'   },

  // extra March
  { date: '2026-03-06', type: 'sale', area: 'Eletro', volume: 3500, commission: 70, orderId: '300000100', customerId: '5678901', paymentMethod: 'outros' },
  { date: '2026-03-06', type: 'sale', area: 'Móveis', volume: 2000, commission: 40, orderId: '300000101', customerId: '6789012', paymentMethod: 'avista' },
  { date: '2026-03-09', type: 'sale', area: 'Eletro', volume: 4200, commission: 84, orderId: '300000102', customerId: '7890123', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-09', type: 'sale', area: 'Construção', volume: 1800, commission: 36, orderId: '300000103', customerId: '8901234', paymentMethod: 'outros' },
  { date: '2026-03-09', type: 'sale', area: 'Cimento/Ferro', volume: 1500, commission: 7.5, orderId: '300000104', customerId: '9012345', paymentMethod: 'avista' },
  { date: '2026-03-12', type: 'sale', area: 'Eletro', volume: 3000, commission: 60, orderId: '300000105', customerId: '1234567', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-12', type: 'sale', area: 'Móveis', volume: 2500, commission: 50, orderId: '300000106', customerId: '2345678', paymentMethod: 'outros' },
  { date: '2026-03-12', type: 'refund', area: 'Eletro', volume: -500, commission: -10, orderId: '300000107', customerId: '3456789', paymentMethod: 'avista' },
  { date: '2026-03-16', type: 'sale', area: 'Eletro', volume: 3800, commission: 76, orderId: '300000108', customerId: '4567890', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-16', type: 'sale', area: 'Construção', volume: 2200, commission: 44, orderId: '300000109', customerId: '5678901', paymentMethod: 'outros' },
  { date: '2026-03-19', type: 'sale', area: 'Eletro', volume: 2800, commission: 56, orderId: '300000110', customerId: '6789012', paymentMethod: 'avista' },
  { date: '2026-03-19', type: 'sale', area: 'Móveis', volume: 1500, commission: 30, orderId: '300000111', customerId: '7890123', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-19', type: 'sale', area: 'Garantia', volume: 700, commission: 14, orderId: '300000112', customerId: '8901234', paymentMethod: 'outros' },
  { date: '2026-02-28', type: 'sale',   area: 'Eletro',               volume:  7000, commission: 133,   orderId: '300000006', customerId: '2222003', paymentMethod: 'avista'   },
  { date: '2026-02-28', type: 'sale',   area: 'Móveis',               volume:  4500, commission:  85.5, orderId: '300000007', customerId: '2222004', paymentMethod: 'cartaoQQ' },
]

const seller3Transactions: Transaction[] = [
  { date: '2026-03-05', type: 'sale',   area: 'Eletro',               volume: 20000, commission: 400,   orderId: '400000001', customerId: '3333001', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-05', type: 'sale',   area: 'Móveis',               volume: 14000, commission: 280,   orderId: '400000002', customerId: '3333002', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'sale',   area: 'Cimento/Ferro',        volume:  9000, commission:  45,   orderId: '400000003', customerId: '3333003', paymentMethod: 'avista'   },
  { date: '2026-03-05', type: 'refund', area: 'Eletro',               volume: -3500, commission: -66.5, orderId: '400000004', customerId: '3333001', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-04', type: 'sale',   area: 'Eletro',               volume: 22000, commission: 440,   orderId: '400000005', customerId: '3333004', paymentMethod: 'avista'   },
  { date: '2026-03-04', type: 'sale',   area: 'Móveis',               volume: 15000, commission: 300,   orderId: '400000006', customerId: '3333005', paymentMethod: 'cartaoQQ' },

  // extra March
  { date: '2026-03-06', type: 'sale', area: 'Eletro', volume: 25000, commission: 500, orderId: '400000100', customerId: '2345678', paymentMethod: 'avista' },
  { date: '2026-03-06', type: 'sale', area: 'Móveis', volume: 15000, commission: 300, orderId: '400000101', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-06', type: 'sale', area: 'Cimento/Ferro', volume: 8000, commission: 40, orderId: '400000102', customerId: '4567890', paymentMethod: 'outros' },
  { date: '2026-03-09', type: 'sale', area: 'Eletro', volume: 20000, commission: 400, orderId: '400000103', customerId: '5678901', paymentMethod: 'avista' },
  { date: '2026-03-09', type: 'sale', area: 'Construção', volume: 18000, commission: 360, orderId: '400000104', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-09', type: 'refund', area: 'Eletro', volume: -5000, commission: -100, orderId: '400000105', customerId: '7890123', paymentMethod: 'outros' },
  { date: '2026-03-12', type: 'sale', area: 'Eletro', volume: 28000, commission: 560, orderId: '400000106', customerId: '8901234', paymentMethod: 'avista' },
  { date: '2026-03-12', type: 'sale', area: 'Móveis', volume: 16000, commission: 320, orderId: '400000107', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-12', type: 'sale', area: 'Cimento/Ferro', volume: 7000, commission: 35, orderId: '400000108', customerId: '1234567', paymentMethod: 'outros' },
  { date: '2026-03-16', type: 'sale', area: 'Eletro', volume: 22000, commission: 440, orderId: '400000109', customerId: '2345678', paymentMethod: 'avista' },
  { date: '2026-03-16', type: 'sale', area: 'Construção', volume: 12000, commission: 240, orderId: '400000110', customerId: '3456789', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-16', type: 'sale', area: 'Garantia', volume: 3000, commission: 60, orderId: '400000111', customerId: '4567890', paymentMethod: 'outros' },
  { date: '2026-03-18', type: 'sale', area: 'Eletro', volume: 25000, commission: 500, orderId: '400000112', customerId: '5678901', paymentMethod: 'avista' },
  { date: '2026-03-18', type: 'sale', area: 'Móveis', volume: 15000, commission: 300, orderId: '400000113', customerId: '6789012', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-18', type: 'refund', area: 'Eletro', volume: -3000, commission: -60, orderId: '400000114', customerId: '7890123', paymentMethod: 'outros' },
  { date: '2026-03-18', type: 'sale', area: 'Cimento/Ferro', volume: 6000, commission: 30, orderId: '400000115', customerId: '8901234', paymentMethod: 'avista' },
  { date: '2026-03-20', type: 'sale', area: 'Eletro', volume: 18000, commission: 360, orderId: '400000116', customerId: '9012345', paymentMethod: 'cartaoQQ' },
  { date: '2026-03-20', type: 'sale', area: 'Construção', volume: 12000, commission: 240, orderId: '400000117', customerId: '1234567', paymentMethod: 'outros' },
  { date: '2026-02-28', type: 'sale',   area: 'Eletro',               volume: 25000, commission: 475,   orderId: '400000007', customerId: '3333002', paymentMethod: 'avista'   },
  { date: '2026-02-28', type: 'sale',   area: 'Construção',           volume: 13000, commission: 247,   orderId: '400000008', customerId: '3333003', paymentMethod: 'outros'   },
]

export const mockSellers: SellerData[] = [
  {
    user: mockUser,
    summary: mockSummary,
    transactions: mockTransactions,
  },
  {
    user: { id: 'u_124', name: 'Maria Santos', store: 'Loja 045 - Porto Alegre', role: 'seller' },
    summary: { period: '2026-03', dsrRate: DSR, cfRate: CF_RATE, tiers: defaultTiers, accumulated: { totalVolume: 220000, commissionWithoutDsr: 4840, commissionWithDsr: 5904.8 } },
    transactions: seller1Transactions,
  },
  {
    user: { id: 'u_125', name: 'Pedro Costa', store: 'Loja 045 - Porto Alegre', role: 'seller' },
    summary: { period: '2026-03', dsrRate: DSR, cfRate: CF_RATE, tiers: defaultTiers, accumulated: { totalVolume: 78000, commissionWithoutDsr: 1482, commissionWithDsr: 1808.04 } },
    transactions: seller2Transactions,
  },
  {
    user: { id: 'u_126', name: 'Carlos Mendes', store: 'Loja 045 - Porto Alegre', role: 'seller' },
    summary: { period: '2026-03', dsrRate: DSR, cfRate: CF_RATE, tiers: defaultTiers, accumulated: { totalVolume: 312000, commissionWithoutDsr: 7488, commissionWithDsr: 9135.36 } },
    transactions: seller3Transactions,
  },
]

export const mockStoreOverview: StoreOverview = {
  totalVolume: mockSellers.reduce((s, seller) => s + seller.summary.accumulated.totalVolume, 0),
  totalCommission: mockSellers.reduce((s, seller) => s + seller.summary.accumulated.commissionWithoutDsr, 0),
  totalCommissionWithDsr: mockSellers.reduce((s, seller) => s + seller.summary.accumulated.commissionWithDsr, 0),
  sellersCount: mockSellers.length,
  topSeller: mockSellers.reduce(
    (top, seller) =>
      seller.summary.accumulated.commissionWithDsr > top.commission
        ? { name: seller.user.name, commission: seller.summary.accumulated.commissionWithDsr }
        : top,
    { name: '', commission: 0 }
  ),
}

// ─── Caixa ──────────────────────────────────────────────────────────────────
const caixaTransactions: Transaction[] = [
  // ── 2026-03-01 ──────────────────────────────────────────────────────────
  { date: '2026-03-01', type: 'sale', area: 'Encargos EP',           volume: 1000, commission: 15,  orderId: 'C10000001', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Produção',              volume: 1000, commission: 16,  orderId: 'C10000002', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Liquidação Antecipada', volume:  857, commission: 12,  orderId: 'C10000003', customerId: 'C002', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Cartão',                volume: 1000, commission: 12,  orderId: 'C10000004', customerId: 'C003', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Seguros',               volume:  150, commission: 15,  orderId: 'C10000005', customerId: 'C004', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Quero prêmio',          volume:  100, commission: 10,  orderId: 'C10000006', customerId: 'C005', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Casa protegida',        volume:  200, commission: 20,  orderId: 'C10000007', customerId: 'C006', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Devolução',             volume:  500, commission: 10,  orderId: 'C10000008', customerId: 'C007', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Adesão Parcelamento',   volume: 1800, commission: 36,  orderId: 'C10000009', customerId: 'C008', paymentMethod: 'outros' },
  // ── 2026-03-02 ──────────────────────────────────────────────────────────
  { date: '2026-03-02', type: 'sale', area: 'Encargos EP',           volume: 1333, commission: 20,  orderId: 'C10000011', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Produção',              volume:  500, commission:  8,  orderId: 'C10000012', customerId: 'C002', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Liquidação Antecipada', volume: 1714, commission: 24,  orderId: 'C10000013', customerId: 'C003', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Cartão',                volume:  750, commission:  9,  orderId: 'C10000014', customerId: 'C004', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Seguros',               volume:  150, commission: 15,  orderId: 'C10000015', customerId: 'C005', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Quero prêmio',          volume:  100, commission: 10,  orderId: 'C10000016', customerId: 'C006', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Casa protegida',        volume:  200, commission: 20,  orderId: 'C10000017', customerId: 'C007', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Devolução',             volume:  250, commission:  5,  orderId: 'C10000018', customerId: 'C008', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Adesão Parcelamento',   volume:  900, commission: 18,  orderId: 'C10000019', customerId: 'C009', paymentMethod: 'outros' },
  // ── 2026-03-03 ──────────────────────────────────────────────────────────
  { date: '2026-03-03', type: 'sale', area: 'Encargos EP',           volume:  667, commission: 10,  orderId: 'C10000021', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Produção',              volume: 1500, commission: 24,  orderId: 'C10000022', customerId: 'C002', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Liquidação Antecipada', volume:  857, commission: 12,  orderId: 'C10000023', customerId: 'C003', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Cartão',                volume: 1250, commission: 15,  orderId: 'C10000024', customerId: 'C004', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Seguros',               volume:  300, commission: 30,  orderId: 'C10000025', customerId: 'C005', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Quero prêmio',          volume:  100, commission: 10,  orderId: 'C10000026', customerId: 'C006', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Devolução',             volume:  500, commission: 10,  orderId: 'C10000027', customerId: 'C007', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Adesão Parcelamento',   volume: 1800, commission: 36,  orderId: 'C10000028', customerId: 'C008', paymentMethod: 'outros' },
  // ── 2026-03-04 ──────────────────────────────────────────────────────────
  { date: '2026-03-04', type: 'sale', area: 'Encargos EP',           volume: 1000, commission: 15,  orderId: 'C10000031', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Produção',              volume: 1000, commission: 16,  orderId: 'C10000032', customerId: 'C002', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Cartão',                volume: 1000, commission: 12,  orderId: 'C10000033', customerId: 'C003', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Seguros',               volume:  150, commission: 15,  orderId: 'C10000034', customerId: 'C004', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Casa protegida',        volume:  200, commission: 20,  orderId: 'C10000035', customerId: 'C005', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Devolução',             volume:  500, commission: 10,  orderId: 'C10000036', customerId: 'C006', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Adesão Parcelamento',   volume: 2700, commission: 54,  orderId: 'C10000037', customerId: 'C007', paymentMethod: 'outros' },
  // ── 2026-03-05 ──────────────────────────────────────────────────────────
  { date: '2026-03-05', type: 'sale', area: 'Encargos EP',           volume: 1667, commission: 25,  orderId: 'C10000041', customerId: 'C001', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Produção',              volume: 1000, commission: 16,  orderId: 'C10000042', customerId: 'C002', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Liquidação Antecipada', volume:  857, commission: 12,  orderId: 'C10000043', customerId: 'C003', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Cartão',                volume:  500, commission:  6,  orderId: 'C10000044', customerId: 'C004', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Seguros',               volume:  150, commission: 15,  orderId: 'C10000045', customerId: 'C005', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Quero prêmio',          volume:  200, commission: 20,  orderId: 'C10000046', customerId: 'C006', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Casa protegida',        volume:  200, commission: 20,  orderId: 'C10000047', customerId: 'C007', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Devolução',             volume:  500, commission: 10,  orderId: 'C10000048', customerId: 'C008', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Adesão Parcelamento',   volume: 1800, commission: 36,  orderId: 'C10000049', customerId: 'C009', paymentMethod: 'outros' },
]

// ─── Auxiliar Operacional ────────────────────────────────────────────────────
const auxiliarTransactions: Transaction[] = [
  // ── 2026-03-01 ──────────────────────────────────────────────────────────
  { date: '2026-03-01', type: 'sale', area: 'Encargos EP', volume: 1333, commission: 20, orderId: 'A10000001', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Produção',    volume: 1250, commission: 20, orderId: 'A10000002', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Devolução',   volume:  600, commission: 12, orderId: 'A10000003', customerId: 'A002', paymentMethod: 'outros' },
  { date: '2026-03-01', type: 'sale', area: 'Cartão',      volume:  750, commission:  9, orderId: 'A10000004', customerId: 'A003', paymentMethod: 'outros' },
  // ── 2026-03-02 ──────────────────────────────────────────────────────────
  { date: '2026-03-02', type: 'sale', area: 'Encargos EP', volume: 1333, commission: 20, orderId: 'A10000011', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Produção',    volume:  938, commission: 15, orderId: 'A10000012', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Devolução',   volume:  400, commission:  8, orderId: 'A10000013', customerId: 'A002', paymentMethod: 'outros' },
  { date: '2026-03-02', type: 'sale', area: 'Cartão',      volume: 1000, commission: 12, orderId: 'A10000014', customerId: 'A003', paymentMethod: 'outros' },
  // ── 2026-03-03 ──────────────────────────────────────────────────────────
  { date: '2026-03-03', type: 'sale', area: 'Encargos EP', volume: 1600, commission: 24, orderId: 'A10000021', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Produção',    volume: 1563, commission: 25, orderId: 'A10000022', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Devolução',   volume:  800, commission: 16, orderId: 'A10000023', customerId: 'A002', paymentMethod: 'outros' },
  { date: '2026-03-03', type: 'sale', area: 'Cartão',      volume:  500, commission:  6, orderId: 'A10000024', customerId: 'A003', paymentMethod: 'outros' },
  // ── 2026-03-04 ──────────────────────────────────────────────────────────
  { date: '2026-03-04', type: 'sale', area: 'Encargos EP', volume: 1067, commission: 16, orderId: 'A10000031', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Produção',    volume: 1250, commission: 20, orderId: 'A10000032', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Devolução',   volume:  600, commission: 12, orderId: 'A10000033', customerId: 'A002', paymentMethod: 'outros' },
  { date: '2026-03-04', type: 'sale', area: 'Cartão',      volume:  750, commission:  9, orderId: 'A10000034', customerId: 'A003', paymentMethod: 'outros' },
  // ── 2026-03-05 ──────────────────────────────────────────────────────────
  { date: '2026-03-05', type: 'sale', area: 'Encargos EP', volume: 1333, commission: 20, orderId: 'A10000041', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Produção',    volume: 1250, commission: 20, orderId: 'A10000042', customerId: 'A001', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Devolução',   volume:  600, commission: 12, orderId: 'A10000043', customerId: 'A002', paymentMethod: 'outros' },
  { date: '2026-03-05', type: 'sale', area: 'Cartão',      volume:  750, commission:  9, orderId: 'A10000044', customerId: 'A003', paymentMethod: 'outros' },
]

export const caixaEmployee: SellerData = {
  user: { id: 'c_001', name: 'Fernanda Caixa', store: 'Loja 045 - Porto Alegre', role: 'caixa' },
  summary: {
    period: '2026-03',
    dsrRate: DSR,
    cfRate: 0,
    tiers: [],
    accumulated: {
      totalVolume: caixaTransactions.reduce((s, t) => s + t.volume, 0),
      commissionWithoutDsr: caixaTransactions.reduce((s, t) => s + t.commission, 0),
      commissionWithDsr:    Math.round(caixaTransactions.reduce((s, t) => s + t.commission, 0) * (1 + DSR) * 100) / 100,
    },
  },
  transactions: caixaTransactions,
}

export const auxiliarEmployee: SellerData = {
  user: { id: 'a_001', name: 'Bruno Auxiliar Op.', store: 'Loja 045 - Porto Alegre', role: 'auxiliar' },
  summary: {
    period: '2026-03',
    dsrRate: DSR,
    cfRate: 0,
    tiers: [],
    accumulated: {
      totalVolume: auxiliarTransactions.reduce((s, t) => s + t.volume, 0),
      commissionWithoutDsr: auxiliarTransactions.reduce((s, t) => s + t.commission, 0),
      commissionWithDsr:    Math.round(auxiliarTransactions.reduce((s, t) => s + t.commission, 0) * (1 + DSR) * 100) / 100,
    },
  },
  transactions: auxiliarTransactions,
}

export const allEmployees: SellerData[] = [...mockSellers, caixaEmployee, auxiliarEmployee]
