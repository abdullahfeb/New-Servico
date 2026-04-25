import React from 'react';

export default function ProviderDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-2xl text-white font-bold">
          P
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Provider Dashboard</h1>
          <p className="text-gray-600">Manage your services and bookings</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">📅</span>
            </div>
            <h3 className="font-bold text-lg">Today's Jobs</h3>
          </div>
          <p className="text-3xl font-bold text-emerald-600">3</p>
          <p className="text-sm text-gray-500">2 confirmed, 1 pending</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="font-bold text-lg">Rating</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">4.9</p>
          <p className="text-sm text-gray-500">247 reviews</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">৳</span>
            </div>
            <h3 className="font-bold text-lg">Earnings</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600">৳ 1,25,000</p>
          <p className="text-sm text-gray-500">This month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">👥</span>
            </div>
            <h3 className="font-bold text-lg">Total Jobs</h3>
          </div>
          <p className="text-3xl font-bold text-orange-600">1,247</p>
          <p className="text-sm text-gray-500">Completed</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h3 className="font-bold text-xl mb-6">Today's Schedule</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-semibold">AC Repair - Mr. Rahman</h4>
                <p className="text-sm text-gray-500">Mirpur DOHS, Dhaka</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-emerald-600">৳ 1,200</p>
                <p className="text-xs text-gray-400">2:00 PM</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h4 className="font-semibold">Plumbing - Mrs. Akter</h4>
                <p className="text-sm text-gray-500">Uttara Sector 10</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-emerald-600">৳ 800</p>
                <p className="text-xs text-gray-400">5:30 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h3 className="font-bold text-xl mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="group flex flex-col items-center p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all">
              <span className="text-2xl mb-2 group-hover:text-primary-600">➕</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">Add Service</span>
            </button>
            <button className="group flex flex-col items-center p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all">
              <span className="text-2xl mb-2 group-hover:text-primary-600">📱</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">Availability</span>
            </button>
            <button className="group flex flex-col items-center p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all">
              <span className="text-2xl mb-2 group-hover:text-primary-600">💰</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">Payouts</span>
            </button>
            <button className="group flex flex-col items-center p-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all">
              <span className="text-2xl mb-2 group-hover:text-primary-600">⭐</span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600">Reviews</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center text-gray-500">
        <p>Need help? Contact support at support@servico.xyz</p>
      </div>
    </div>
  );
}

