import BookingsList from '../BookingsList'

export default function BookingsListExample() {
  const bookings = [
    {
      id: '1',
      providerName: 'Rajesh Kumar',
      service: 'Electrical Installation',
      date: 'Jan 15, 2025',
      time: '2:00 PM - 4:00 PM',
      location: 'Connaught Place, Delhi',
      status: 'confirmed' as const,
      amount: 1500,
    },
    {
      id: '2',
      providerName: 'Priya Sharma',
      service: 'Wedding Planning',
      date: 'Feb 20, 2025',
      time: '10:00 AM - 12:00 PM',
      location: 'Bandra, Mumbai',
      status: 'pending' as const,
      amount: 25000,
    },
    {
      id: '3',
      providerName: 'Amit Patel',
      service: 'Plumbing Repair',
      date: 'Dec 28, 2024',
      time: '11:00 AM - 1:00 PM',
      location: 'Koramangala, Bangalore',
      status: 'completed' as const,
      amount: 800,
    },
  ]

  return (
    <div className="max-w-3xl p-4">
      <BookingsList bookings={bookings} />
    </div>
  )
}
