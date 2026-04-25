import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { User, Mail, Phone, Edit3 } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');

  const handleSave = () => {
    // Mock save
    alert('Profile updated! (Mock)');
    setEditing(false);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <User className="w-7 h-7 text-primary-500" />
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-8 max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Account Information</h2>
          <button
            onClick={() => setEditing(!editing)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            {editing ? 'Cancel' : 'Edit'}
          </button>
        </div>
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              Name
            </label>
            {editing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            ) : (
              <p className="text-xl font-semibold text-gray-900">{user?.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <Mail className="w-4 h-4 text-gray-500" />
              Email
            </label>
            <p className="text-xl font-semibold text-gray-900">{user?.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
              <Phone className="w-4 h-4 text-gray-500" />
              Phone Number
            </label>
            {editing ? (
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="+1 (555) 123-4567"
              />
            ) : (
              <p className="text-lg text-gray-900">Not set</p>
            )}
          </div>
        </div>
        {editing && (
          <div className="mt-8 pt-6 border-t border-gray-200 flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-primary-500 text-white py-3 px-6 rounded-xl font-semibold hover:bg-primary-600 transition-all"
            >
              Save Changes
            </button>
            <button
              onClick={() => setEditing(false)}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-all"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

