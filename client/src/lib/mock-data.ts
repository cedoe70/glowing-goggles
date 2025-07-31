export interface Cryptocurrency {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume24h: number;
  icon: string;
  color: string;
}

export interface Holding {
  id: string;
  cryptoId: string;
  name: string;
  symbol: string;
  amount: number;
  value: number;
  change24h: number;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  type: 'BUY' | 'SELL';
  asset: string;
  amount: string;
  price: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface User {
  id: string;
  name: string;
  email: string;
  portfolioValue: number;
  lastActive: string;
  status: 'Active' | 'Inactive';
  initials: string;
  color: string;
}

export interface AdminMetrics {
  totalUsers: number;
  platformVolume: string;
  activeTrades: number;
  systemHealth: number;
}

export interface SystemService {
  name: string;
  status: 'Operational' | 'Degraded' | 'Down';
  color: string;
}

export const mockCryptocurrencies: Cryptocurrency[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 43127.50,
    change24h: 2.34,
    marketCap: 845000000000,
    volume24h: 28000000000,
    icon: '₿',
    color: 'bg-orange-500'
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 2641.85,
    change24h: -1.27,
    marketCap: 318000000000,
    volume24h: 15000000000,
    icon: 'Ξ',
    color: 'bg-blue-600'
  },
  {
    id: 'binancecoin',
    name: 'Binance Coin',
    symbol: 'BNB',
    price: 312.47,
    change24h: 4.18,
    marketCap: 48000000000,
    volume24h: 1200000000,
    icon: '◉',
    color: 'bg-yellow-500'
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.4927,
    change24h: 6.73,
    marketCap: 17000000000,
    volume24h: 820000000,
    icon: '◈',
    color: 'bg-blue-400'
  }
];

export const mockHoldings: Holding[] = [
  {
    id: '1',
    cryptoId: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    amount: 0.5127,
    value: 22067.45,
    change24h: 2.34,
    icon: '₿',
    color: 'bg-orange-500'
  },
  {
    id: '2',
    cryptoId: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    amount: 4.23,
    value: 11174.93,
    change24h: -1.27,
    icon: 'Ξ',
    color: 'bg-blue-600'
  },
  {
    id: '3',
    cryptoId: 'binancecoin',
    name: 'Binance Coin',
    symbol: 'BNB',
    amount: 28.7,
    value: 8967.89,
    change24h: 4.18,
    icon: '◉',
    color: 'bg-yellow-500'
  },
  {
    id: '4',
    cryptoId: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    amount: 11234,
    value: 5536.36,
    change24h: 6.73,
    icon: '◈',
    color: 'bg-blue-400'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'BUY',
    asset: 'Bitcoin',
    amount: '0.0234 BTC',
    price: '$42,845.32',
    date: 'Dec 15, 2023',
    status: 'Completed'
  },
  {
    id: '2',
    type: 'SELL',
    asset: 'Ethereum',
    amount: '1.25 ETH',
    price: '$2,658.90',
    date: 'Dec 14, 2023',
    status: 'Completed'
  },
  {
    id: '3',
    type: 'BUY',
    asset: 'Cardano',
    amount: '2,500 ADA',
    price: '$0.4615',
    date: 'Dec 13, 2023',
    status: 'Pending'
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@email.com',
    portfolioValue: 47832.45,
    lastActive: '2 hours ago',
    status: 'Active',
    initials: 'AJ',
    color: 'bg-blue-600'
  },
  {
    id: '2',
    name: 'Sarah Miller',
    email: 'sarah@email.com',
    portfolioValue: 23156.78,
    lastActive: '1 day ago',
    status: 'Active',
    initials: 'SM',
    color: 'bg-purple-600'
  },
  {
    id: '3',
    name: 'Mike Wilson',
    email: 'mike@email.com',
    portfolioValue: 89432.21,
    lastActive: '3 hours ago',
    status: 'Inactive',
    initials: 'MW',
    color: 'bg-green-600'
  }
];

export const mockAdminMetrics: AdminMetrics = {
  totalUsers: 24857,
  platformVolume: '$2.4M',
  activeTrades: 1247,
  systemHealth: 99.9
};

export const mockSystemServices: SystemService[] = [
  {
    name: 'Trading Engine',
    status: 'Operational',
    color: 'bg-green-500'
  },
  {
    name: 'Database',
    status: 'Operational',
    color: 'bg-green-500'
  },
  {
    name: 'Payment Gateway',
    status: 'Degraded',
    color: 'bg-yellow-500'
  },
  {
    name: 'API Services',
    status: 'Operational',
    color: 'bg-green-500'
  }
];

export const mockPortfolioData = [
  { date: '2023-12-01', value: 42000 },
  { date: '2023-12-02', value: 43200 },
  { date: '2023-12-03', value: 41800 },
  { date: '2023-12-04', value: 44500 },
  { date: '2023-12-05', value: 46200 },
  { date: '2023-12-06', value: 45800 },
  { date: '2023-12-07', value: 47832 }
];

export const mockActivityLog = [
  {
    id: '1',
    description: 'New user registration: alex@email.com',
    timestamp: '2 minutes ago',
    type: 'user'
  },
  {
    id: '2',
    description: 'Large trade executed: $50,000 BTC',
    timestamp: '5 minutes ago',
    type: 'trade'
  },
  {
    id: '3',
    description: 'System maintenance scheduled',
    timestamp: '10 minutes ago',
    type: 'system'
  },
  {
    id: '4',
    description: 'Failed login attempt detected',
    timestamp: '15 minutes ago',
    type: 'security'
  }
];
