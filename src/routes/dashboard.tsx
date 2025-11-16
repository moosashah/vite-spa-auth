import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ProtectedRoute } from '@/components/ProtectedRoute'

export const Route = createFileRoute('/dashboard')({
  component: () => (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  ),
})

function Dashboard() {
  const navigate = useNavigate()

  const stats = [
    { name: 'Total Users', value: '1,234', change: '+12%', changeType: 'positive' },
    { name: 'Revenue', value: '$45,678', change: '+8%', changeType: 'positive' },
    { name: 'Active Sessions', value: '89', change: '-2%', changeType: 'negative' },
    { name: 'Conversion Rate', value: '3.2%', change: '+0.5%', changeType: 'positive' },
  ]

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Signed up', time: '2 minutes ago' },
    { id: 2, user: 'Jane Smith', action: 'Made a purchase', time: '5 minutes ago' },
    { id: 3, user: 'Bob Johnson', action: 'Updated profile', time: '10 minutes ago' },
    { id: 4, user: 'Alice Brown', action: 'Logged in', time: '15 minutes ago' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Welcome back! Here's what's happening with your application today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white p-6 rounded-lg shadow">
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className={`mt-2 text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change} from last month
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                  </div>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <button
                onClick={() => navigate({ to: '/about' })}
                className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <div className="font-medium">View About Page</div>
                <div className="text-sm opacity-75">Learn more about this application</div>
              </button>
              <button
                onClick={() => navigate({ to: '/about' })}
                className="w-full text-left px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
              >
                <div className="font-medium">View Demo</div>
                <div className="text-sm opacity-75">See TanStack Query in action</div>
              </button>
              <button
                onClick={() => navigate({ to: '/login' })}
                className="w-full text-left px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
              >
                <div className="font-medium">Sign Out</div>
                <div className="text-sm opacity-75">Log out of your account</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}