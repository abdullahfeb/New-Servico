import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';
import { Calendar, MapPin, Clock, CheckCircle2, Clock as ClockIcon } from 'lucide-react';

export default function MyBookings() {
  const { bookings } = useAuth();

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    completed: 'bg-blue-100 text-blue-800 border-blue-200',
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="w-7 h-7 text-primary-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-1">{bookings.length} active bookings</p>
        </div>
      </div>
      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-semibold">
                  HC
                </div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900">{booking.serviceName}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      Your location
                    </div>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" />
                      2 hours
                    </div>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[booking.status]}`}>
                {booking.status.toUpperCase()}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-gray-500">
              <span>Date: {booking.date} | Time: {booking.time}</span>
              <span>Provider: {services.find(s => s.id === booking.serviceId)?.providers[booking.providerIndex]?.name || 'N/A'}</span>
              <span>Amount: ৳{booking.totalAmount}</span>
            </div>
          </div>
        ))}
        {bookings.length === 0 && (
          <div className="text-center py-20">
            <CheckCircle2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No bookings yet</h3>
            <p className="text-gray-600 mb-6">Book your first service to see it here.</p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-all"
            >
              Book Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

