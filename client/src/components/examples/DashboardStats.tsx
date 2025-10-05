import DashboardStats from '../DashboardStats'
import { Calendar, DollarSign, Star, Users } from 'lucide-react'

export default function DashboardStatsExample() {
  const stats = [
    {
      title: 'Total Bookings',
      value: '24',
      change: 12,
      icon: <Calendar className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Total Earnings',
      value: '₹45,600',
      change: 8,
      icon: <DollarSign className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Average Rating',
      value: '4.8',
      change: 5,
      icon: <Star className="w-6 h-6 text-primary" />,
    },
    {
      title: 'Active Clients',
      value: '18',
      change: -3,
      icon: <Users className="w-6 h-6 text-primary" />,
    },
  ]

  return (
    <div className="p-4">
      <DashboardStats stats={stats} />
    </div>
  )
}
