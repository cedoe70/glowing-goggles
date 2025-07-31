import { Card, CardContent } from '@/components/ui/card';
import type { Cryptocurrency } from '@/lib/mock-data';

interface CryptoCardProps {
  crypto: Cryptocurrency;
}

export function CryptoCard({ crypto }: CryptoCardProps) {
  const isPositive = crypto.change24h > 0;
  
  return (
    <Card className="hover:shadow-xl transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className={`w-10 h-10 ${crypto.color} rounded-full flex items-center justify-center text-white font-bold mr-3`}>
              {crypto.icon}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
              <p className="text-sm text-gray-600">{crypto.symbol}</p>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-2xl font-bold text-gray-900">
            ${crypto.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className={`text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}{crypto.change24h.toFixed(2)}% (24h)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
