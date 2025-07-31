import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockAnalyticsData = [
  { date: '2023-12-01', users: 1200, volume: 850000, trades: 450 },
  { date: '2023-12-02', users: 1350, volume: 920000, trades: 520 },
  { date: '2023-12-03', users: 1180, volume: 780000, trades: 380 },
  { date: '2023-12-04', users: 1480, volume: 1100000, trades: 640 },
  { date: '2023-12-05', users: 1620, volume: 1200000, trades: 720 },
  { date: '2023-12-06', users: 1550, volume: 1050000, trades: 680 },
  { date: '2023-12-07', users: 1780, volume: 1350000, trades: 850 }
];

export function AdminAnalytics() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Platform Analytics</CardTitle>
          <div className="flex space-x-2">
            <Button size="sm" className="bg-blue-600 text-white">Today</Button>
            <Button size="sm" variant="ghost" className="text-gray-600">Week</Button>
            <Button size="sm" variant="ghost" className="text-gray-600">Month</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockAnalyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip 
                formatter={(value: number, name: string) => {
                  if (name === 'volume') return [`$${(value / 1000).toFixed(0)}k`, 'Volume'];
                  return [value.toLocaleString(), name];
                }}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <Area 
                type="monotone" 
                dataKey="volume" 
                stackId="1"
                stroke="#10b981" 
                fill="#10b981"
                fillOpacity={0.3}
              />
              <Area 
                type="monotone" 
                dataKey="users" 
                stackId="2"
                stroke="#2563eb" 
                fill="#2563eb"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
