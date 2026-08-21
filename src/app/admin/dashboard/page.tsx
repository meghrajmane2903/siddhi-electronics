"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CalendarCheck, 
  Clock, 
  CheckCircle2, 
  Users, 
  Phone, 
  Wrench, 
  Trash2, 
  Eye, 
  Settings, 
  LogOut, 
  Search,
  Filter,
  X,
  Save,
  Building,
  Mail,
  MessageSquare,
  MapPin
} from 'lucide-react';
import { BookingRecord, CustomerRecord } from '@/lib/store';
import { ApplianceService, INITIAL_SERVICES, BUSINESS_INFO } from '@/lib/servicesData';
import { useBusinessSettings } from '@/context/SettingsContext';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { updateSettingsState, refetchSettings } = useBusinessSettings();
  const [activeTab, setActiveTab] = useState<'bookings' | 'services' | 'customers' | 'settings'>('bookings');
  const [isLoading, setIsLoading] = useState(true);

  // Data states
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [services, setServices] = useState<ApplianceService[]>(INITIAL_SERVICES);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  
  // Settings form local state
  const [settings, setSettings] = useState({
    name: BUSINESS_INFO.name,
    phone: BUSINESS_INFO.phone,
    whatsapp: BUSINESS_INFO.whatsapp,
    email: BUSINESS_INFO.email,
    businessHours: BUSINESS_INFO.businessHours,
    serviceAreas: BUSINESS_INFO.serviceAreas as string[] | string
  });

  // Filters & search
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Selected booking modal state
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);

  // Settings form status
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    // Check admin authentication
    const token = localStorage.getItem('admin_auth_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchData();
    fetchCurrentSettings();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings);
        extractCustomers(data.bookings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCurrentSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      if (data.success && data.settings) {
        setSettings({
          name: data.settings.name || BUSINESS_INFO.name,
          phone: data.settings.phone || BUSINESS_INFO.phone,
          whatsapp: data.settings.whatsapp || BUSINESS_INFO.whatsapp,
          email: data.settings.email || BUSINESS_INFO.email,
          businessHours: data.settings.businessHours || BUSINESS_INFO.businessHours,
          serviceAreas: data.settings.serviceAreas || BUSINESS_INFO.serviceAreas
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const extractCustomers = (bList: BookingRecord[]) => {
    const map = new Map<string, CustomerRecord>();
    bList.forEach((b) => {
      if (!map.has(b.phone)) {
        map.set(b.phone, {
          id: `CUST-${b.phone.slice(-4)}`,
          name: b.customerName,
          phone: b.phone,
          address: b.address,
          totalBookings: 1,
          lastBookingDate: b.preferredDate
        });
      } else {
        const item = map.get(b.phone)!;
        item.totalBookings += 1;
      }
    });
    setCustomers(Array.from(map.values()));
  };

  const handleStatusChange = async (id: string, status: BookingRecord['status']) => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status })
      });
      const data = await res.json();
      if (data.success) {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking({ ...selectedBooking, status });
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking record?')) return;
    try {
      const res = await fetch(`/api/bookings?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setBookings(prev => prev.filter(b => b.id !== id));
        if (selectedBooking?.id === id) setSelectedBooking(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();
      if (data.success) {
        updateSettingsState(data.settings);
        await refetchSettings();
        setSettingsSaved(true);
        setTimeout(() => setSettingsSaved(false), 3500);
      }
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth_token');
    router.push('/admin/login');
  };

  // Stats calculation
  const todayStr = new Date().toISOString().split('T')[0];
  const todayBookingsCount = bookings.filter(b => b.preferredDate === todayStr || b.createdAt.startsWith(todayStr)).length;
  const pendingCount = bookings.filter(b => b.status === 'PENDING').length;
  const completedCount = bookings.filter(b => b.status === 'COMPLETED').length;
  const totalCustomersCount = customers.length;

  // Filtered bookings
  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.phone.includes(searchQuery) ||
                          b.appliance.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      
      {/* Top Admin Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-md">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-white">Owner Portal</h1>
              <p className="text-xs text-slate-400">Siddhi Electronics Management</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3.5 py-2 rounded-xl border border-slate-700 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'bookings' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Bookings ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('customers')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'customers' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customers ({totalCustomersCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'services' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Services ({services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'settings' ? 'bg-blue-600 text-white shadow-sm' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>

        {/* Overview Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Today's Bookings</span>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <CalendarCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-gray-900">{todayBookingsCount}</p>
            <p className="text-xs text-gray-500">Scheduled for today</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Pending Action</span>
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-amber-600">{pendingCount}</p>
            <p className="text-xs text-gray-500">Awaiting owner callback</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Completed Repairs</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-emerald-600">{completedCount}</p>
            <p className="text-xs text-gray-500">Finished doorstep jobs</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Customers</span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-black text-purple-600">{totalCustomersCount}</p>
            <p className="text-xs text-gray-500">Unique local clients</p>
          </div>
        </div>

        {/* TAB 1: BOOKINGS MODULE */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden space-y-4 p-6">
            
            {/* Search & Status Filter bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search customer, phone, appliance or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-xs sm:text-sm"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400 shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm bg-white font-semibold"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <th className="p-3.5">ID & Customer</th>
                    <th className="p-3.5">Appliance</th>
                    <th className="p-3.5">Address</th>
                    <th className="p-3.5">Date & Time</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500 text-sm">
                        No bookings found matching filters.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-3.5">
                          <div className="font-bold text-gray-900">{b.customerName}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                            <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] font-mono">{b.id}</span>
                            <span>•</span>
                            <a href={`tel:${b.phone}`} className="text-blue-600 hover:underline">{b.phone}</a>
                          </div>
                        </td>

                        <td className="p-3.5">
                          <span className="font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg text-xs">
                            {b.appliance}
                          </span>
                        </td>

                        <td className="p-3.5 max-w-xs">
                          <div className="text-xs text-gray-700 truncate" title={b.address}>
                            {b.address}
                          </div>
                        </td>

                        <td className="p-3.5 text-xs text-gray-600 whitespace-nowrap">
                          <div>{b.preferredDate}</div>
                          <div className="text-[11px] text-gray-400">{b.preferredTime}</div>
                        </td>

                        <td className="p-3.5">
                          <select
                            value={b.status}
                            onChange={(e) => handleStatusChange(b.id, e.target.value as any)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer ${
                              b.status === 'PENDING' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              b.status === 'CONFIRMED' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                              b.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                              'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="CONFIRMED">CONFIRMED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        </td>

                        <td className="p-3.5 text-right space-x-2">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="p-1.5 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-gray-100"
                            title="View Full Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          <a
                            href={`tel:${b.phone}`}
                            className="p-1.5 inline-block rounded-lg text-emerald-600 hover:bg-emerald-50"
                            title="Call Customer"
                          >
                            <Phone className="w-4 h-4" />
                          </a>

                          <button
                            onClick={() => handleDeleteBooking(b.id)}
                            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 2: CUSTOMERS MODULE */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Customer Directory</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-200 text-xs font-bold uppercase text-gray-500">
                    <th className="p-3.5">Customer Name</th>
                    <th className="p-3.5">Phone</th>
                    <th className="p-3.5">Saved Address</th>
                    <th className="p-3.5">Total Bookings</th>
                    <th className="p-3.5">Last Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-gray-900">{c.name}</td>
                      <td className="p-3.5 text-blue-600 font-mono text-xs">
                        <a href={`tel:${c.phone}`}>{c.phone}</a>
                      </td>
                      <td className="p-3.5 text-xs text-gray-600 max-w-xs truncate">{c.address}</td>
                      <td className="p-3.5">
                        <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded text-xs font-bold">
                          {c.totalBookings} Booking(s)
                        </span>
                      </td>
                      <td className="p-3.5 text-xs text-gray-500">{c.lastBookingDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SERVICES MODULE */}
        {activeTab === 'services' && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Services Catalog Management</h2>
                <p className="text-xs text-gray-500">Toggle or inspect offered appliance repair categories</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div key={srv.id} className="p-5 rounded-2xl border border-gray-200 flex gap-4 items-start bg-slate-50">
                  <img src={srv.image} alt={srv.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-gray-900 text-base">{srv.name}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{srv.shortDescription}</p>
                    <span className="inline-block mt-2 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      Active Service
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS MODULE */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 max-w-2xl mx-auto space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Business Profile Settings</h2>
              <p className="text-xs text-gray-500">Update business owner contact details, operating hours & service coverage areas</p>
            </div>

            {settingsSaved && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Business settings & service areas updated globally across website!</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Business Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={settings.name}
                    onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold"
                  />
                  <Building className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Owner Phone</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold"
                    />
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold"
                    />
                    <MessageSquare className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Business Email</label>
                <div className="relative">
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold"
                  />
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Business Operating Hours</label>
                <div className="relative">
                  <input
                    type="text"
                    value={settings.businessHours}
                    onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold"
                  />
                  <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Service Areas Section */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Service Coverage Areas (Comma-separated)</label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={Array.isArray(settings.serviceAreas) ? settings.serviceAreas.join(', ') : settings.serviceAreas}
                    onChange={(e) => {
                      const raw = e.target.value;
                      setSettings({ ...settings, serviceAreas: raw });
                    }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 outline-none text-sm font-semibold resize-none"
                    placeholder="e.g. Downtown, North Sector, West Suburbs, Central City, Green Park"
                  />
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                </div>
                <p className="text-[11px] text-gray-400 mt-1">Separate neighborhood names with commas. Updates immediately refresh the Contact page & Footer.</p>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl shadow-sm text-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save Settings Globally</span>
              </button>
            </form>
          </div>
        )}

      </div>

      {/* Booking View Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 border border-gray-200 shadow-2xl relative">
            <button
              onClick={() => setSelectedBooking(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1 border-b border-gray-100 pb-3">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{selectedBooking.id}</span>
              <h3 className="text-2xl font-bold text-gray-900">{selectedBooking.customerName}</h3>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl">
                <span className="text-gray-500 font-medium">Appliance Service:</span>
                <span className="font-bold text-blue-600">{selectedBooking.appliance}</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl space-y-1">
                <span className="text-gray-500 font-medium block text-xs">Customer Phone:</span>
                <a href={`tel:${selectedBooking.phone}`} className="font-bold text-gray-900 text-base text-blue-600 underline">
                  {selectedBooking.phone}
                </a>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl space-y-1">
                <span className="text-gray-500 font-medium block text-xs">Service Address:</span>
                <p className="font-semibold text-gray-800">{selectedBooking.address}</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl space-y-1">
                <span className="text-gray-500 font-medium block text-xs">Reported Symptom / Problem:</span>
                <p className="font-medium text-gray-900 italic">"{selectedBooking.problem}"</p>
              </div>

              {selectedBooking.imageUrl && (
                <div className="bg-slate-50 p-3 rounded-xl space-y-2">
                  <span className="text-gray-500 font-medium block text-xs">Customer Photo Attachment:</span>
                  <img src={selectedBooking.imageUrl} alt="Attached symptom" className="w-full h-40 object-cover rounded-xl border border-gray-200" />
                </div>
              )}

              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                <span className="text-gray-500 font-medium">Booking Status:</span>
                <select
                  value={selectedBooking.status}
                  onChange={(e) => handleStatusChange(selectedBooking.id, e.target.value as any)}
                  className="font-bold text-xs px-3 py-1.5 rounded-lg border bg-white"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>

            <div className="pt-3 flex gap-3">
              <a
                href={`tel:${selectedBooking.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3 rounded-xl text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Customer Now</span>
              </a>

              <button
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
