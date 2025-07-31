import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/lib/api';
import { AdminAnalytics } from '@/components/admin-analytics';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Users, 
  BarChart3, 
  RefreshCw, 
  Heart, 
  Plus, 
  Download,
  Bell,
  Ban,
  FolderSync,
  Settings,
  Edit
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['admin', 'metrics'],
    queryFn: adminApi.getMetrics,
  });

  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: adminApi.getUsers,
  });

  const { data: systemServices, isLoading: servicesLoading } = useQuery({
    queryKey: ['admin', 'services'],
    queryFn: adminApi.getSystemServices,
  });

  const { data: activityLog, isLoading: activityLoading } = useQuery({
    queryKey: ['admin', 'activity'],
    queryFn: adminApi.getActivityLog,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Platform management and analytics</p>
            </div>
            <div className="mt-4 sm:mt-0 flex space-x-3">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Users</p>
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              {metricsLoading ? (
                <Skeleton className="h-8 w-20 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">{metrics?.totalUsers.toLocaleString()}</p>
              )}
              <p className="text-sm text-green-600">+12.5% this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Platform Volume</p>
                <BarChart3 className="h-5 w-5 text-green-600" />
              </div>
              {metricsLoading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">{metrics?.platformVolume}</p>
              )}
              <p className="text-sm text-green-600">+8.3% this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Active Trades</p>
                <RefreshCw className="h-5 w-5 text-purple-600" />
              </div>
              {metricsLoading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-gray-900">{metrics?.activeTrades.toLocaleString()}</p>
              )}
              <p className="text-sm text-gray-600">Live orders</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">System Health</p>
                <Heart className="h-5 w-5 text-red-600" />
              </div>
              {metricsLoading ? (
                <Skeleton className="h-8 w-16 mb-2" />
              ) : (
                <p className="text-3xl font-bold text-green-600">{metrics?.systemHealth}%</p>
              )}
              <p className="text-sm text-green-600">Uptime</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Platform Analytics */}
          <div className="lg:col-span-2 space-y-8">
            <AdminAnalytics />

            {/* User Management */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Recent Users</h2>
                  <Button variant="ghost" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View All Users
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 text-gray-600 font-medium">User</th>
                        <th className="text-left py-3 text-gray-600 font-medium">Portfolio Value</th>
                        <th className="text-left py-3 text-gray-600 font-medium">Last Active</th>
                        <th className="text-left py-3 text-gray-600 font-medium">Status</th>
                        <th className="text-left py-3 text-gray-600 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usersLoading
                        ? [...Array(3)].map((_, i) => (
                            <tr key={i} className="border-b border-gray-100">
                              <td className="py-4">
                                <div className="flex items-center">
                                  <Skeleton className="w-8 h-8 rounded-full mr-3" />
                                  <div>
                                    <Skeleton className="h-4 w-20 mb-1" />
                                    <Skeleton className="h-3 w-24" />
                                  </div>
                                </div>
                              </td>
                              <td className="py-4"><Skeleton className="h-4 w-20" /></td>
                              <td className="py-4"><Skeleton className="h-4 w-16" /></td>
                              <td className="py-4"><Skeleton className="h-6 w-16" /></td>
                              <td className="py-4"><Skeleton className="h-4 w-4" /></td>
                            </tr>
                          ))
                        : users?.map((user) => (
                            <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                              <td className="py-4">
                                <div className="flex items-center">
                                  <div className={`w-8 h-8 ${user.color} rounded-full flex items-center justify-center text-white text-sm font-bold mr-3`}>
                                    {user.initials}
                                  </div>
                                  <div>
                                    <p className="font-medium text-gray-900">{user.name}</p>
                                    <p className="text-sm text-gray-600">{user.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 text-gray-900 font-medium">
                                ${user.portfolioValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </td>
                              <td className="py-4 text-gray-600">{user.lastActive}</td>
                              <td className="py-4">
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  user.status === 'Active' 
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {user.status}
                                </span>
                              </td>
                              <td className="py-4">
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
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

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* System Status */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">System Status</h2>
                <div className="space-y-4">
                  {servicesLoading
                    ? [...Array(4)].map((_, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <Skeleton className="w-3 h-3 rounded-full mr-3" />
                            <Skeleton className="h-4 w-24" />
                          </div>
                          <Skeleton className="h-4 w-20" />
                        </div>
                      ))
                    : systemServices?.map((service, index) => (
                        <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                          service.status === 'Operational' 
                            ? 'bg-green-50'
                            : service.status === 'Degraded'
                            ? 'bg-yellow-50'
                            : 'bg-red-50'
                        }`}>
                          <div className="flex items-center">
                            <div className={`w-3 h-3 ${service.color} rounded-full mr-3`}></div>
                            <span className="text-gray-900 font-medium">{service.name}</span>
                          </div>
                          <span className={`text-sm ${
                            service.status === 'Operational' 
                              ? 'text-green-700'
                              : service.status === 'Degraded'
                              ? 'text-yellow-700'
                              : 'text-red-700'
                          }`}>
                            {service.status}
                          </span>
                        </div>
                      ))
                  }
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  <Button variant="ghost" className="w-full justify-start p-3 bg-gray-50 hover:bg-gray-100">
                    <Bell className="h-4 w-4 text-blue-600 mr-3" />
                    <span className="text-gray-900">Send Notification</span>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start p-3 bg-gray-50 hover:bg-gray-100">
                    <Ban className="h-4 w-4 text-red-600 mr-3" />
                    <span className="text-gray-900">Suspend User</span>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start p-3 bg-gray-50 hover:bg-gray-100">
                    <FolderSync className="h-4 w-4 text-green-600 mr-3" />
                    <span className="text-gray-900">Refresh Data</span>
                  </Button>
                  <Button variant="ghost" className="w-full justify-start p-3 bg-gray-50 hover:bg-gray-100">
                    <Settings className="h-4 w-4 text-gray-600 mr-3" />
                    <span className="text-gray-900">System Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Activity Log</h2>
                <div className="space-y-4">
                  {activityLoading
                    ? [...Array(4)].map((_, i) => (
                        <div key={i} className="flex items-start space-x-3">
                          <Skeleton className="w-2 h-2 rounded-full mt-2" />
                          <div className="flex-1">
                            <Skeleton className="h-4 w-full mb-1" />
                            <Skeleton className="h-3 w-20" />
                          </div>
                        </div>
                      ))
                    : activityLog?.map((activity) => (
                        <div key={activity.id} className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            activity.type === 'user' 
                              ? 'bg-blue-600'
                              : activity.type === 'trade'
                              ? 'bg-green-600'
                              : activity.type === 'system'
                              ? 'bg-yellow-500'
                              : 'bg-red-600'
                          }`}></div>
                          <div>
                            <p className="text-sm text-gray-900">{activity.description}</p>
                            <p className="text-xs text-gray-600">{activity.timestamp}</p>
                          </div>
                        </div>
                      ))
                  }
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
