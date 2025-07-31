import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { portfolioApi, cryptoApi } from '@/lib/api';
import { PortfolioChart } from '@/components/portfolio-chart';
import { HoldingsList } from '@/components/holdings-list';
import { Skeleton } from '@/components/ui/skeleton';
import { Wallet, DollarSign, TrendingUp, Coins, Plus } from 'lucide-react';

export default function UserDashboard() {
  const { data: portfolio, isLoading: portfolioLoading } = useQuery({
    queryKey: ['portfolio', 'overview'],
    queryFn: portfolioApi.getOverview,
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: cryptoApi.getTransactions,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Dashboard Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Portfolio Dashboard</h1>
              <p className="text-gray-600">Welcome back, Alex Johnson</p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Buy Crypto
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Balance</p>
                <Wallet className="h-5 w-5 text-blue-600" />
              </div>
              {portfolioLoading ? (
                <Skeleton className="h-8 w-32 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">
                  ${portfolio?.totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              )}
              <p className="text-sm text-green-600">+8.2% this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Available Cash</p>
                <DollarSign className="h-5 w-5 text-green-600" />
              </div>
              {portfolioLoading ? (
                <Skeleton className="h-8 w-32 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">
                  ${portfolio?.availableCash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              )}
              <p className="text-sm text-gray-600">Ready to invest</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Today's P&L</p>
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              {portfolioLoading ? (
                <Skeleton className="h-8 w-32 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-green-600">
                  +${portfolio?.todayPnL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              )}
              <p className="text-sm text-green-600">+{portfolio?.todayPnLPercent.toFixed(2)}%</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Active Positions</p>
                <Coins className="h-5 w-5 text-purple-600" />
              </div>
              {portfolioLoading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">{portfolio?.activePositions}</p>
              )}
              <p className="text-sm text-gray-600">Cryptocurrencies</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Chart */}
          <div className="lg:col-span-2">
            <PortfolioChart />
          </div>

          {/* Holdings */}
          <HoldingsList />
        </div>

        {/* Recent Transactions */}
        <div className="mt-8">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Transactions</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 text-gray-600 font-medium">Type</th>
                      <th className="text-left py-3 text-gray-600 font-medium">Asset</th>
                      <th className="text-left py-3 text-gray-600 font-medium">Amount</th>
                      <th className="text-left py-3 text-gray-600 font-medium">Price</th>
                      <th className="text-left py-3 text-gray-600 font-medium">Date</th>
                      <th className="text-left py-3 text-gray-600 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactionsLoading
                      ? [...Array(3)].map((_, i) => (
                          <tr key={i} className="border-b border-gray-100">
                            <td className="py-4"><Skeleton className="h-6 w-12" /></td>
                            <td className="py-4"><Skeleton className="h-4 w-16" /></td>
                            <td className="py-4"><Skeleton className="h-4 w-20" /></td>
                            <td className="py-4"><Skeleton className="h-4 w-20" /></td>
                            <td className="py-4"><Skeleton className="h-4 w-24" /></td>
                            <td className="py-4"><Skeleton className="h-6 w-20" /></td>
                          </tr>
                        ))
                      : transactions?.map((transaction) => (
                          <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-4">
                              <span className={`px-2 py-1 text-white text-xs rounded-full ${
                                transaction.type === 'BUY' ? 'bg-green-600' : 'bg-red-600'
                              }`}>
                                {transaction.type}
                              </span>
                            </td>
                            <td className="py-4 text-gray-900 font-medium">{transaction.asset}</td>
                            <td className="py-4 text-gray-900">{transaction.amount}</td>
                            <td className="py-4 text-gray-900">{transaction.price}</td>
                            <td className="py-4 text-gray-600">{transaction.date}</td>
                            <td className="py-4">
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                transaction.status === 'Completed' 
                                  ? 'bg-green-100 text-green-800'
                                  : transaction.status === 'Pending'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {transaction.status}
                              </span>
                            </td>
                          </tr>
                        ))
                    }
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
