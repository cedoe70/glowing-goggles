import { 
  mockCryptocurrencies, 
  mockHoldings, 
  mockTransactions, 
  mockUsers, 
  mockAdminMetrics, 
  mockSystemServices,
  mockPortfolioData,
  mockActivityLog
} from './mock-data';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const cryptoApi = {
  getCryptocurrencies: async () => {
    await delay(500);
    return mockCryptocurrencies;
  },

  getHoldings: async () => {
    await delay(300);
    return mockHoldings;
  },

  getTransactions: async () => {
    await delay(400);
    return mockTransactions;
  },

  getPortfolioData: async () => {
    await delay(600);
    return mockPortfolioData;
  }
};

export const adminApi = {
  getUsers: async () => {
    await delay(500);
    return mockUsers;
  },

  getMetrics: async () => {
    await delay(300);
    return mockAdminMetrics;
  },

  getSystemServices: async () => {
    await delay(200);
    return mockSystemServices;
  },

  getActivityLog: async () => {
    await delay(400);
    return mockActivityLog;
  }
};

export const portfolioApi = {
  getOverview: async () => {
    await delay(400);
    return {
      totalBalance: 47832.45,
      availableCash: 3247.80,
      todayPnL: 1247.33,
      todayPnLPercent: 2.68,
      activePositions: 12
    };
  }
};
