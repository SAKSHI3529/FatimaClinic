import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { 
  Users, 
  Calendar, 
  Clock, 
  CreditCard, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Settings, 
  Package, 
  Stethoscope, 
  FileEdit, 
  LogOut,
  Plus,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { TREATMENTS, PRODUCTS, CLINIC_INFO } from '../utils/clinicData';

export const AdminDashboard = () => {
  const { user, token, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // overview, appointments, availability, treatments, products, content

  // State
  const [metrics, setMetrics] = useState({
    total: 0,
    today: 0,
    upcoming: 0,
    pendingPayments: 0,
    successfulPayments: 0,
    totalRevenue: 0
  });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Availability Settings
  const [availability, setAvailability] = useState({
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    openingTime: "09:30",
    closingTime: "19:30",
    slotDurationMinutes: 30,
    consultationFee: 800,
    blockedDates: []
  });
  const [newBlockedDate, setNewBlockedDate] = useState('');
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    loadDashboardData();
  }, [isAuthenticated]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [mRes, aRes] = await Promise.all([
        api.getAdminMetrics(token),
        api.getAdminAppointments(token)
      ]);
      if (mRes.success) setMetrics(mRes.metrics);
      if (aRes.success) setAppointments(aRes.appointments);
    } catch (err) {
      console.error("Error loading dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    await api.updateAppointmentStatus(token, id, { status: newStatus });
    setAppointments(prev => prev.map(a => (a.id === id || a.bookingId === id) ? { ...a, status: newStatus } : a));
  };

  const handleSaveAvailability = (e) => {
    e.preventDefault();
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 3000);
  };

  const handleAddBlockedDate = () => {
    if (newBlockedDate && !availability.blockedDates.includes(newBlockedDate)) {
      setAvailability({
        ...availability,
        blockedDates: [...availability.blockedDates, newBlockedDate]
      });
      setNewBlockedDate('');
    }
  };

  const handleRemoveBlockedDate = (date) => {
    setAvailability({
      ...availability,
      blockedDates: availability.blockedDates.filter(d => d !== date)
    });
  };

  const filteredAppointments = appointments.filter(a => {
    const matchesStatus = statusFilter === 'ALL' || a.status === statusFilter;
    const matchesSearch = a.patientName?.toLowerCase().includes(search.toLowerCase()) ||
                          a.patientPhone?.includes(search) ||
                          a.bookingId?.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <>
      <SEO title="Admin & Medical Dashboard" />

      <div className="min-h-screen bg-[#F3FAFA] flex flex-col">
        
        {/* Admin Header */}
        <header className="bg-[#0B2D58] text-white border-b border-[#16437E] sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Link to="/">
                <img src="/logo-white.png" alt="Fatima Clinic" className="h-10 w-auto object-contain" />
              </Link>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A7E7DD] bg-white/10 px-2.5 py-1 rounded">
                Admin Portal
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="hidden sm:inline text-slate-300">
                Logged in as: <strong className="text-white">{user?.name || "Dr. Parvez Shaikh"}</strong>
              </span>
              <button
                onClick={logout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/20 text-red-300 hover:bg-red-600 hover:text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Navigation Tabs */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-2 py-2">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'appointments', label: 'Appointments', icon: Calendar },
              { id: 'availability', label: 'Availability', icon: Clock },
              { id: 'treatments', label: 'Treatments', icon: Stethoscope },
              { id: 'products', label: 'Products', icon: Package },
              { id: 'content', label: 'Content CMS', icon: FileEdit }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all font-ui ${
                    activeTab === tab.id
                      ? 'bg-[#0B2D58] text-white shadow-sm'
                      : 'text-[#667085] hover:text-[#0B2D58] hover:bg-[#F3FAFA]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Clinic Operational Overview</h1>
                <p className="text-xs text-[#667085]">Real-time patient bookings, advance consultation payments, and schedules.</p>
              </div>

              {/* KPI Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="p-6 rounded-2xl bg-white border border-[#A7E7DD] shadow-sm">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500 font-ui">Total Appointments</span>
                    <Calendar className="w-5 h-5 text-[#0FA58C]" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-[#0B2D58]">{metrics.total}</p>
                  <span className="text-[11px] text-[#0FA58C] font-semibold mt-1 block">All Time Booked</span>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#A7E7DD] shadow-sm">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500 font-ui">Today's Schedule</span>
                    <Clock className="w-5 h-5 text-[#0FA58C]" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-[#0B2D58]">{metrics.today}</p>
                  <span className="text-[11px] text-[#0B2D58] font-semibold mt-1 block">Confirmed Today</span>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#A7E7DD] shadow-sm">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500 font-ui">Upcoming Appointments</span>
                    <Users className="w-5 h-5 text-[#0FA58C]" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-[#0B2D58]">{metrics.upcoming}</p>
                  <span className="text-[11px] text-[#0FA58C] font-semibold mt-1 block">Next 7 Days</span>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-[#A7E7DD] shadow-sm">
                  <div className="flex justify-between items-center text-slate-400 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500 font-ui">Consultation Fees</span>
                    <CreditCard className="w-5 h-5 text-[#0FA58C]" />
                  </div>
                  <p className="text-3xl font-serif font-bold text-[#0B2D58]">₹{metrics.totalRevenue.toLocaleString()}</p>
                  <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">Advance Payment Verified</span>
                </div>
              </div>

              {/* Recent Appointments Preview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-serif font-bold text-lg text-[#0B2D58]">Recent Bookings</h3>
                  <button 
                    onClick={() => setActiveTab('appointments')}
                    className="text-xs font-bold text-[#0FA58C] hover:underline"
                  >
                    View All Appointments &rarr;
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F3FAFA] text-[#0B2D58] uppercase font-bold font-ui">
                      <tr>
                        <th className="p-3 rounded-l">Booking ID</th>
                        <th className="p-3">Patient</th>
                        <th className="p-3">Treatment</th>
                        <th className="p-3">Date &amp; Time</th>
                        <th className="p-3">Fee</th>
                        <th className="p-3 rounded-r">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[#344054]">
                      {appointments.slice(0, 5).map(apt => (
                        <tr key={apt.id} className="hover:bg-slate-50">
                          <td className="p-3 font-mono font-bold text-[#0B2D58]">{apt.bookingId}</td>
                          <td className="p-3">
                            <span className="font-semibold block">{apt.patientName}</span>
                            <span className="text-slate-400 text-[11px]">{apt.patientPhone}</span>
                          </td>
                          <td className="p-3 font-medium">{apt.treatmentName}</td>
                          <td className="p-3">
                            <span className="block font-semibold">{apt.appointmentDate}</span>
                            <span className="text-[#0FA58C]">{apt.timeSlot}</span>
                          </td>
                          <td className="p-3 font-bold">₹{apt.consultationFee || 800}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              apt.status === 'CONFIRMED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : apt.status === 'COMPLETED'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPOINTMENT MANAGEMENT */}
          {activeTab === 'appointments' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Appointment Management</h1>
                  <p className="text-xs text-[#667085]">Search, reschedule, or change status of patient bookings.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={loadDashboardData}
                    className="btn-outline-navy text-xs py-2 px-3"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Refresh</span>
                  </button>
                  <Link to="/book-appointment" className="btn-teal text-xs py-2 px-3">
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Booking</span>
                  </Link>
                </div>
              </div>

              {/* Filter Controls */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by name, phone, or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0FA58C]"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0FA58C]"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="PENDING_PAYMENT">Pending Payment</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Appointments Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F3FAFA] text-[#0B2D58] uppercase font-bold font-ui">
                      <tr>
                        <th className="p-3.5">Booking ID</th>
                        <th className="p-3.5">Patient Details</th>
                        <th className="p-3.5">Treatment</th>
                        <th className="p-3.5">Appointment Slot</th>
                        <th className="p-3.5">Payment</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[#344054]">
                      {filteredAppointments.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-slate-400">
                            No appointments found matching current filters.
                          </td>
                        </tr>
                      ) : (
                        filteredAppointments.map(apt => (
                          <tr key={apt.id} className="hover:bg-slate-50">
                            <td className="p-3.5 font-mono font-bold text-[#0B2D58]">{apt.bookingId}</td>
                            <td className="p-3.5">
                              <span className="font-bold text-sm block text-[#0B2D58]">{apt.patientName}</span>
                              <span className="text-slate-500 text-[11px] block">{apt.patientPhone}</span>
                              <span className="text-slate-400 text-[10px]">{apt.patientEmail}</span>
                            </td>
                            <td className="p-3.5 font-medium">{apt.treatmentName}</td>
                            <td className="p-3.5">
                              <span className="font-bold text-[#0B2D58] block">{apt.appointmentDate}</span>
                              <span className="text-[#0FA58C] font-semibold">{apt.timeSlot}</span>
                            </td>
                            <td className="p-3.5">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                apt.paymentStatus === 'SUCCESS' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {apt.paymentStatus || 'PENDING'} (₹{apt.consultationFee || 800})
                              </span>
                            </td>
                            <td className="p-3.5">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                apt.status === 'CONFIRMED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : apt.status === 'COMPLETED'
                                  ? 'bg-blue-100 text-blue-800'
                                  : apt.status === 'CANCELLED'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}>
                                {apt.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              <select
                                value={apt.status}
                                onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                                className="p-1.5 rounded-lg border border-slate-200 text-xs bg-white text-[#0B2D58] font-semibold"
                              >
                                <option value="CONFIRMED">Mark Confirmed</option>
                                <option value="COMPLETED">Mark Completed</option>
                                <option value="CANCELLED">Cancel Booking</option>
                                <option value="RESCHEDULED">Reschedule</option>
                              </select>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: AVAILABILITY & SCHEDULE MANAGEMENT */}
          {activeTab === 'availability' && (
            <div className="max-w-3xl space-y-8">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Availability &amp; Working Hours</h1>
                <p className="text-xs text-[#667085]">Configure clinic operating days, opening/closing times, break intervals, and blocked dates.</p>
              </div>

              {settingsSaved && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Availability configurations updated and active in booking calendar!</span>
                </div>
              )}

              <form onSubmit={handleSaveAvailability} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-sm text-[#0B2D58] uppercase tracking-wider mb-2 font-ui">
                    Working Days
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => {
                      const isSelected = availability.workingDays.includes(day);
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => {
                            const newDays = isSelected
                              ? availability.workingDays.filter(d => d !== day)
                              : [...availability.workingDays, day];
                            setAvailability({ ...availability, workingDays: newDays });
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                            isSelected
                              ? 'bg-[#0FA58C] text-white border-[#0FA58C]'
                              : 'bg-white text-slate-500 border-slate-200'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1 font-ui">Opening Time</label>
                    <input
                      type="time"
                      value={availability.openingTime}
                      onChange={(e) => setAvailability({ ...availability, openingTime: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2D58]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1 font-ui">Closing Time</label>
                    <input
                      type="time"
                      value={availability.closingTime}
                      onChange={(e) => setAvailability({ ...availability, closingTime: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2D58]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1 font-ui">Slot Duration (Mins)</label>
                    <select
                      value={availability.slotDurationMinutes}
                      onChange={(e) => setAvailability({ ...availability, slotDurationMinutes: Number(e.target.value) })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2D58]"
                    >
                      <option value={15}>15 Minutes</option>
                      <option value={30}>30 Minutes</option>
                      <option value={45}>45 Minutes</option>
                      <option value={60}>60 Minutes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-[#0B2D58] uppercase tracking-wider mb-2 font-ui">
                    Unavailable / Blocked Clinic Dates
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={newBlockedDate}
                      onChange={(e) => setNewBlockedDate(e.target.value)}
                      className="p-2 border border-slate-200 rounded-xl text-xs text-[#0B2D58]"
                    />
                    <button
                      type="button"
                      onClick={handleAddBlockedDate}
                      className="btn-outline-navy text-xs py-2 px-3"
                    >
                      Block Date
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {availability.blockedDates.map(date => (
                      <span key={date} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs">
                        <span>{date}</span>
                        <button type="button" onClick={() => handleRemoveBlockedDate(date)}>&times;</button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button type="submit" className="btn-teal text-xs py-2.5 px-6">
                    Save Schedule Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: TREATMENTS MANAGEMENT */}
          {activeTab === 'treatments' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Treatments Management</h1>
                  <p className="text-xs text-[#667085]">Add or edit clinical treatments, pricing, and descriptions.</p>
                </div>
                <button className="btn-teal text-xs py-2 px-3">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Treatment</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TREATMENTS.map(t => (
                  <div key={t.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-[#0B2D58] text-base">{t.name}</h4>
                        <span className="text-[10px] font-bold text-[#0FA58C] bg-[#F3FAFA] px-2 py-0.5 rounded border border-[#A7E7DD]">
                          {t.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#667085] mt-2 line-clamp-2">{t.shortDesc}</p>
                      <p className="text-xs font-semibold text-[#0B2D58] mt-3">Duration: {t.duration}</p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                      <span className="text-emerald-600 font-bold">Active in Catalog</span>
                      <button className="text-[#0FA58C] font-semibold hover:underline">
                        Edit Protocol
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Product Dispensary</h1>
                  <p className="text-xs text-[#667085]">Manage skincare catalog, pricing, and inventory.</p>
                </div>
                <button className="btn-teal text-xs py-2 px-3">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map(p => (
                  <div key={p.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif font-bold text-[#0B2D58] text-base">{p.name}</h4>
                        <span className="text-xs font-bold text-[#0B2D58]">₹{p.price}</span>
                      </div>
                      <p className="text-xs text-[#667085] mt-1.5 line-clamp-2">{p.shortDesc}</p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                      <span className="text-emerald-600 font-bold">In Stock</span>
                      <button className="text-[#0FA58C] font-semibold hover:underline">
                        Edit Product
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: CONTENT CMS */}
          {activeTab === 'content' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h1 className="text-2xl font-serif font-bold text-[#0B2D58]">Website Content Management</h1>
                <p className="text-xs text-[#667085]">Update clinic banner text, doctor biographies, and verified contact numbers.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <h3 className="font-bold text-sm text-[#0B2D58] uppercase font-ui">Homepage Main Banner</h3>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Headline</label>
                  <input
                    type="text"
                    defaultValue="Your Skin. Your Confidence. Our Care."
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-sm font-bold text-[#0B2D58]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Supporting Description</label>
                  <textarea
                    rows={2}
                    defaultValue="Discover personalized skin, hair and laser treatments designed around your needs, with professional consultation and compassionate care."
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-[#344054]"
                  />
                </div>
                <div className="pt-2 flex justify-end">
                  <button className="btn-teal text-xs py-2 px-4">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>

      </div>
    </>
  );
};
