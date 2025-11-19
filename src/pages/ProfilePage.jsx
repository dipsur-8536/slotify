import React, { useState, useEffect } from "react";
import { Calendar, Settings, Clock, MapPin, Edit3, Bell, X, CheckCircle, ClipboardCheck } from "lucide-react";
import { getToken, isAuthenticated } from '../lib/auth';
import { getCurrentUser } from '../lib/api';

const defaultState = {
  user: { 
    name: "John Doe", 
    email: "john.doe@example.com", 
    avatar: "JD",
    phone: "+91 98765 43210",
    memberSince: "2023"
  },
  bookings: [
    {
      id: "SP-2025-001234",
      spotName: "Downtown Plaza Garage",
      location: "MG Road, Bangalore",
      date: "2025-10-25",
      time: "10:00 AM - 12:00 PM",
      status: "completed",
      amount: 7.0,
    },
    {
      id: "SP-2025-001232",
      spotName: "Metro Station Lot",
      location: "Indiranagar Metro, Bangalore",
      date: "2025-11-19",
      time: "09:00 AM - 10:00 AM",
      status: "active",
      amount: 1.75,
    },
    {
      id: "SP-2025-001230",
      spotName: "Airport Parking Zone",
      location: "Kempegowda International Airport",
      date: "2025-11-22",
      time: "06:00 AM - 08:00 PM",
      status: "upcoming",
      amount: 25.0,
    },
  ],
};

export default function CarParkingProfileApp() {
  const [state, setState] = useState(defaultState);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", email: "", phone: "" });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  // Fetch user data when component mounts
  useEffect(() => {
    const fetchUserData = async () => {
      if (isAuthenticated()) {
        try {
          const userData = await getCurrentUser();
          if (userData) {
            // Update user data in state
            setState(prevState => ({
              ...prevState,
              user: {
                ...prevState.user,
                name: userData.name,
                email: userData.email,
                avatar: userData.name ? userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : "U"
              }
            }));
            
            // Update edit form with current user data
            setEditForm({
              name: userData.name,
              email: userData.email,
              phone: userData.phone || "+91 98765 43210"
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
      setLoading(false);
    };

    fetchUserData();
  }, []);

  function updateProfile(name, email, phone) {
    setState((s) => ({ ...s, user: { ...s.user, name, email, phone } }));
    setIsEditingProfile(false);
  }

  function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
      setState((s) => ({ 
        ...s, 
        bookings: s.bookings.map((b) => b.id === bookingId ? { ...b, status: "cancelled" } : b) 
      }));
    }
  }

  const upcomingBookings = state.bookings.filter(b => b.status === 'upcoming');
  const activeBookings = state.bookings.filter(b => b.status === 'active');
  const completedBookings = state.bookings.filter(b => b.status === 'completed');

  const filteredBookings = filter === 'all' 
    ? state.bookings 
    : state.bookings.filter(b => b.status === filter);

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, #f8f9fd, #e9ecf5)'
      }}>
        <div>Loading profile...</div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated()) {
    window.location.href = "/login";
    return null;
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #f8f9fd, #e9ecf5)', 
      padding: '2rem 1rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Profile Header */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '2.5rem',
          marginBottom: '2rem',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: '400px',
            height: '400px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            opacity: 0.08,
            borderRadius: '50%'
          }} />

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '2rem',
            position: 'relative',
            zIndex: 1,
            flexWrap: 'wrap'
          }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                fontWeight: 700,
                color: 'white',
                boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
                border: '5px solid white'
              }}>
                {state.user.avatar}
              </div>
              <button 
                onClick={() => alert('Change avatar coming soon!')}
                style={{
                  position: 'absolute',
                  bottom: 5,
                  right: 5,
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'white',
                  border: '2px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                <Edit3 size={16} color="#667eea" />
              </button>
            </div>

            <div style={{ flex: 1, minWidth: '250px' }}>
              <h1 style={{ 
                fontSize: '32px', 
                fontWeight: 700, 
                margin: '0 0 0.5rem 0',
                color: '#1a202c' 
              }}>
                {state.user.name}
              </h1>
              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#718096', fontSize: '14px' }}>
                  <Calendar size={16} />
                  Member since {state.user.memberSince}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#718096', fontSize: '14px' }}>
                  <Settings size={16} />
                  {state.user.email}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#718096', fontSize: '14px' }}>
                  <Bell size={16} />
                  {state.user.phone}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setEditForm({ name: state.user.name, email: state.user.email, phone: state.user.phone });
                setIsEditingProfile(true);
              }}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                border: 'none',
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <Edit3 size={16} />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'TOTAL BOOKINGS', value: state.bookings.length, color: '#1a202c' },
            { label: 'ACTIVE', value: activeBookings.length, color: '#059669' },
            { label: 'UPCOMING', value: upcomingBookings.length, color: '#1e40af' },
            { label: 'COMPLETED', value: completedBookings.length, color: '#6b7280' }
          ].map((stat, i) => (
            <div key={i} style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '16px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.06)',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 600, letterSpacing: '0.5px', marginBottom: '0.5rem' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '28px', fontWeight: 700, color: stat.color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Bookings Section */}
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 700, margin: 0, color: '#1a202c' }}>My Bookings</h2>
            
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              background: '#f3f4f6',
              padding: '0.3rem',
              borderRadius: '12px'
            }}>
              {['all', 'active', 'upcoming', 'completed'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '10px',
                    border: 'none',
                    background: filter === f ? 'white' : 'transparent',
                    color: filter === f ? '#1a202c' : '#6b7280',
                    fontWeight: 600,
                    fontSize: '14px',
                    cursor: 'pointer',
                    boxShadow: filter === f ? '0 2px 5px rgba(0, 0, 0, 0.08)' : 'none',
                    textTransform: 'capitalize',
                    transition: 'all 0.2s'
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {filteredBookings.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#9ca3af' }}>
                <ClipboardCheck size={48} style={{ margin: '0 auto 1rem', opacity: 0.4 }} />
                <p style={{ fontSize: '16px', margin: 0 }}>No bookings found</p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = '#667eea';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 0.4rem 0', color: '#1a202c' }}>
                        {booking.spotName}
                      </h3>
                      <div style={{ fontSize: '14px', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <MapPin size={14} />
                        {booking.location}
                      </div>
                    </div>
                    <span style={{
                      padding: '0.4rem 0.8rem',
                      borderRadius: '999px',
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      background: booking.status === 'active' ? '#d1fae5' : 
                                 booking.status === 'upcoming' ? '#dbeafe' : 
                                 booking.status === 'completed' ? '#e5e7eb' : '#fee2e2',
                      color: booking.status === 'active' ? '#065f46' : 
                             booking.status === 'upcoming' ? '#1e40af' : 
                             booking.status === 'completed' ? '#374151' : '#991b1b'
                    }}>
                      {booking.status}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', color: '#6b7280' }}>
                      <Calendar size={16} style={{ color: '#667eea' }} />
                      {booking.date}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', color: '#6b7280' }}>
                      <Clock size={16} style={{ color: '#667eea' }} />
                      {booking.time}
                    </div>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    paddingTop: '1rem', 
                    borderTop: '1px solid #e5e7eb',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}>
                    <div style={{
                      fontSize: '26px',
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      ${booking.amount.toFixed(2)}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {booking.status === 'upcoming' && (
                        <button
                          onClick={() => cancelBooking(booking.id)}
                          style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            border: 'none',
                            fontWeight: 600,
                            fontSize: '13px',
                            cursor: 'pointer',
                            background: '#fee2e2',
                            color: '#991b1b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            transition: 'all 0.2s'
                          }}
                          onMouseOver={(e) => e.currentTarget.style.background = '#fecaca'}
                          onMouseOut={(e) => e.currentTarget.style.background = '#fee2e2'}
                        >
                          <X size={14} />
                          Cancel
                        </button>
                      )}
                      <button style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        border: '1.5px solid #e5e7eb',
                        fontWeight: 600,
                        fontSize: '13px',
                        cursor: 'pointer',
                        background: 'white',
                        color: '#6b7280',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.2s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = '#667eea';
                        e.currentTarget.style.color = '#667eea';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = '#e5e7eb';
                        e.currentTarget.style.color = '#6b7280';
                      }}>
                        <MapPin size={14} />
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditingProfile && (
        <div 
          onClick={() => setIsEditingProfile(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
            backdropFilter: 'blur(4px)'
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>Edit Profile</h3>
              <button 
                onClick={() => setIsEditingProfile(false)}
                style={{
                  background: '#f3f4f6',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#6b7280',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontSize: '14px', color: '#374151' }}>
                Full Name
              </label>
              <input 
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontSize: '14px', color: '#374151' }}>
                Email
              </label>
              <input 
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontSize: '14px', color: '#374151' }}>
                Phone
              </label>
              <input 
                type="tel"
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                onClick={() => setIsEditingProfile(false)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  background: 'white',
                  color: '#374151',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.borderColor = '#9ca3af'}
                onMouseOut={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              >
                Cancel
              </button>
              <button
                onClick={() => updateProfile(editForm.name, editForm.email, editForm.phone)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  border: 'none',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <CheckCircle size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}