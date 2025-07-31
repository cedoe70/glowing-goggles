import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { cryptoApi } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

export function HoldingsList() {
  const { data: holdings, isLoading } = useQuery({
    queryKey: ['portfolio', 'holdings'],
    queryFn: cryptoApi.getHoldings,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Your Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3">
                <div className="flex items-center">
                  <Skeleton className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <Skeleton className="h-4 w-16 mb-1" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </div>
                <div className="text-right">
                  <Skeleton className="h-4 w-20 mb-1" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {holdings?.map((holding) => {
            const isPositive = holding.change24h > 0;
            return (
              <div
                key={holding.id}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${holding.color} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
                    {holding.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{holding.name}</p>
                    <p className="text-sm text-gray-600">{holding.amount} {holding.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    ${holding.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className={`text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? '+' : ''}{holding.change24h.toFixed(2)}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <Button variant="outline" className="w-full mt-4">
          View All Holdings
        </Button>
      </CardContent>
    </Card>
  );
}
