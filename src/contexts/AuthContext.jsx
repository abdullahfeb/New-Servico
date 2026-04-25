import React, { createContext, useContext, useState, useEffect } from 'react';

// Removed TS interfaces for JS project


const AuthContext = createContext(undefined);


export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedBookings = localStorage.getItem('bookings');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login
    if (password === 'password') {
      const mockUser = { id: '1', email, name: email.split('@')[0] };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      // Mock bookings
        const mockBookings = [
        { id: 'b1', serviceId: 1, serviceName: 'House Cleaning', date: '2024-10-15', status: 'confirmed' },
        { id: 'b2', serviceId: 2, serviceName: 'Window Cleaning', date: '2024-10-20', status: 'pending' },
      ];
      setBookings(mockBookings);
      localStorage.setItem('bookings', JSON.stringify(mockBookings));
    } else {
      alert('Invalid credentials. Use any email with password "password"');
    }
  };

  const register = (email, password, name) => {
    // Mock register
    const mockUser = { id: '1', email, name };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    setBookings([]);
    localStorage.setItem('bookings', JSON.stringify([]));
  };

  const logout = () => {
    setUser(null);
    setBookings([]);
    localStorage.removeItem('user');
    localStorage.removeItem('bookings');
  };

  const createBooking = (bookingData) => {
    const newBooking = {
      id: 'b' + Date.now(),
      ...bookingData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    return newBooking;
  };

  return (
    <AuthContext.Provider value={{ user, bookings, login, register, logout, createBooking, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

