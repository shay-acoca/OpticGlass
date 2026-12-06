import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthContext';
import { useTheme } from '@/app/providers/ThemeContext';
import { useFavorites } from '@/app/providers/FavoritesContext';
import api from '@/shared/api/api';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Shield,
  Package,
  Heart,
  Settings,
  MapPin,
  Phone,
  Edit2,
  LogOut,
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Crown,
  Download,
} from 'lucide-react';

const ProfilePage = () => {
  const { user, login, logout } = useAuth();
  const { isDarkMode } = useTheme();
  const { getFavoritesCount } = useFavorites();
  const [searchParams] = useSearchParams();
  
  const TABS = ['profile', 'addresses', 'settings'];
  const initialTab = TABS.includes(searchParams.get('tab')) ? searchParams.get('tab') : 'profile';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [ordersCount, setOrdersCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);
  
  // Update tab when URL changes
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (TABS.includes(tab)) setActiveTab(tab);
  }, [searchParams]);

  // Fetch real orders data
  useEffect(() => {
    const fetchOrdersData = async () => {
      try {
        const response = await api.get('/orders/my-orders');
        const orders = (response.data.data || []).filter((o) => o.status !== 'cancelled');
        setOrdersCount(orders.length);
        const spent = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
        setTotalSpent(spent);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchOrdersData();
  }, []);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    currentPassword: '',
    newPassword: ''
  });

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      // Update user profile
      await api.put('/auth/profile', formData);
      alert('Profile updated successfully');
      setIsEditing(false);
      // Refresh to show updated data
      window.location.reload(); 
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Error updating profile');
    }
  };

  const downloadMyData = async () => {
    let orders = [];
    try {
      orders = (await api.get('/orders/my-orders')).data.data || [];
    } catch {
      /* the file still holds the profile */
    }
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), profile: user, orders }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'opticglass-my-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package, link: '/orders' },
    { id: 'favorites', label: 'My Favorites', icon: Heart, link: '/favorites' },
    { id: 'addresses', label: 'My Addresses', icon: MapPin },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const stats = [
    { label: 'Total Orders', value: ordersCount.toString(), icon: Package },
    { label: 'Favorites', value: getFavoritesCount().toString(), icon: Heart },
    { label: 'Total Spent', value: `${totalSpent.toLocaleString()} ₪`, icon: Crown },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-gradient-to-b from-stone-100 via-stone-50 to-stone-100'}`}>
      {/* Hero Header */}
      <div className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c9a227]/20 to-transparent" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#c9a227]/5 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-6">
            <Link to="/user/dashboard" className={`flex items-center gap-2 text-sm transition-colors ${isDarkMode ? 'text-white/50 hover:text-[#c9a227]' : 'text-gray-500 hover:text-[#c9a227]'}`}>
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
          </div>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a227]" />
            <span className="text-[#c9a227] uppercase tracking-[0.3em] text-xs font-medium flex items-center gap-2">
              <Sparkles size={14} /> Account Settings
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#c9a227]" />
          </div>
          <h1 className={`text-4xl md:text-5xl font-serif text-center mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            My <span className="italic text-[#c9a227]">Profile</span>
          </h1>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent mx-auto" />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className={`rounded-xl border overflow-hidden sticky top-24 ${isDarkMode ? 'bg-gradient-to-br from-[#1a1a1a] to-[#111] border-white/10' : 'bg-white border-gray-200 shadow-lg'}`}>
              <div className={`p-6 text-center border-b ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#c9a227] to-amber-600 p-[2px]">
                  <div className={`w-full h-full rounded-full flex items-center justify-center ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-white'}`}>
                    <span className={`text-2xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {user?.firstName?.[0]}{user?.lastName?.[0]}
                    </span>
                  </div>
                </div>
                <h2 className={`text-lg font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {user?.firstName} {user?.lastName}
                </h2>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>{user?.email}</p>
                {user?.role === 'admin' && (
                  <span className="inline-flex items-center gap-1 mt-3 px-3 py-1 bg-[#c9a227]/10 border border-[#c9a227]/30 text-[#c9a227] text-xs font-medium rounded-full uppercase tracking-wider">
                    <Shield size={10} /> Admin
                  </span>
                )}
              </div>

              <nav className="p-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  
                  if (item.link) {
                    return (
                      <Link
                        key={item.id}
                        to={item.link}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group text-sm ${
                          isDarkMode 
                            ? 'text-white/60 hover:text-white hover:bg-white/5' 
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                        }`}
                      >
                        <Icon size={18} className="group-hover:text-[#c9a227] transition-colors" />
                        <span className="font-medium">{item.label}</span>
                        <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    );
                  }
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm ${
                        isActive
                          ? 'bg-[#c9a227] text-black'
                          : isDarkMode 
                            ? 'text-white/60 hover:text-white hover:bg-white/5' 
                            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}

                <div className={`my-2 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`} />

                <button
                  onClick={handleLogout}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-500 transition-all text-sm ${
                    isDarkMode ? 'hover:bg-red-500/10' : 'hover:bg-red-50'
                  }`}
                >
                  <LogOut size={18} />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`rounded-xl p-5 border ${
                      isDarkMode 
                        ? 'bg-gradient-to-br from-[#1a1a1a] to-[#111] border-white/10' 
                        : 'bg-white border-gray-200 shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={`text-xs uppercase tracking-wider mb-1 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>{stat.label}</p>
                        <p className={`text-2xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#c9a227]/10 flex items-center justify-center">
                        <Icon size={18} className="text-[#c9a227]" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Main Content Area */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`rounded-xl border p-6 md:p-8 ${
                isDarkMode 
                  ? 'bg-gradient-to-br from-[#1a1a1a] to-[#111] border-white/10' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}
            >
              {activeTab === 'profile' && (
                <div className="space-y-8">
                  <div className={`flex items-center justify-between border-b pb-6 ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                    <h2 className={`text-xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      Personal <span className="italic text-[#c9a227]">Information</span>
                    </h2>
                    <button 
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-2 text-[#c9a227] hover:text-[#d4af37] transition-colors text-sm"
                    >
                      <Edit2 size={16} />
                      <span className="font-medium">{isEditing ? 'Cancel' : 'Edit'}</span>
                    </button>
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleUpdateProfile} className="grid md:grid-cols-2 gap-x-8 gap-y-5">
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`w-full border rounded-lg px-4 py-3 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]/20 transition-colors ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white' 
                              : 'bg-gray-50 border-gray-200 text-gray-900'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`w-full border rounded-lg px-4 py-3 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]/20 transition-colors ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white' 
                              : 'bg-gray-50 border-gray-200 text-gray-900'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full border rounded-lg px-4 py-3 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]/20 transition-colors ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white' 
                              : 'bg-gray-50 border-gray-200 text-gray-900'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full border rounded-lg px-4 py-3 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]/20 transition-colors ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white' 
                              : 'bg-gray-50 border-gray-200 text-gray-900'
                          }`}
                        />
                      </div>
                      <div className={`md:col-span-2 pt-4 border-t mt-4 ${isDarkMode ? 'border-white/10' : 'border-gray-100'}`}>
                        <h3 className={`text-sm font-serif mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Change <span className="italic text-[#c9a227]">Password</span></h3>
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>New Password</label>
                        <input
                          type="password"
                          name="newPassword"
                          value={formData.newPassword}
                          onChange={handleInputChange}
                          placeholder="Leave blank to keep current"
                          className={`w-full border rounded-lg px-4 py-3 focus:border-[#c9a227] focus:outline-none focus:ring-1 focus:ring-[#c9a227]/20 transition-colors ${
                            isDarkMode 
                              ? 'bg-white/5 border-white/10 text-white placeholder-white/30' 
                              : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400'
                          }`}
                        />
                      </div>
                      <div className="md:col-span-2 flex justify-end mt-6">
                        <button 
                          type="submit"
                          className="px-6 py-2.5 bg-[#c9a227] text-black text-sm font-medium uppercase tracking-wider rounded-lg hover:bg-[#d4af37] transition-colors"
                        >
                          Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>First Name</label>
                        <div className={`flex items-center gap-3 font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          <User size={18} className="text-[#c9a227]" />
                          {user?.firstName || 'Not specified'}
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Last Name</label>
                        <div className={`flex items-center gap-3 font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          <User size={18} className="text-[#c9a227]" />
                          {user?.lastName || 'Not specified'}
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Email</label>
                        <div className={`flex items-center gap-3 font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          <Mail size={18} className="text-[#c9a227]" />
                          {user?.email || 'Not specified'}
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs uppercase tracking-wider mb-2 ${isDarkMode ? 'text-white/40' : 'text-gray-400'}`}>Phone</label>
                        <div className={`flex items-center gap-3 font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          <Phone size={18} className="text-[#c9a227]" />
                          {user?.phone || 'Not specified'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <div className="space-y-6" data-testid="profile-addresses">
                  <h2 className={`text-xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    My <span className="italic text-[#c9a227]">Addresses</span>
                  </h2>
                  <div className={`rounded-xl border p-5 ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-gray-50'}`}>
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-white/60' : 'text-gray-600'}`}>
                      Delivery addresses are entered at checkout and kept with each demo order, not in a separate
                      address book. You can find them in the details of each order.
                    </p>
                    <Link
                      to="/orders"
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#c9a227] px-4 text-sm font-medium text-black transition-colors hover:bg-[#d4af37]"
                    >
                      <Package size={16} /> My orders
                    </Link>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-6" data-testid="profile-settings">
                  <h2 className={`text-xl font-serif ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Account <span className="italic text-[#c9a227]">Settings</span>
                  </h2>
                  <div className={`rounded-xl border p-5 ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-gray-50'}`}>
                    <h3 className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Download my data</h3>
                    <p className={`mt-1 ${isDarkMode ? 'text-white/60' : 'text-gray-600'} text-sm`}>
                      A JSON file with your profile and your demo orders, as stored by the API.
                    </p>
                    <button
                      type="button"
                      onClick={downloadMyData}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#c9a227] px-4 text-sm font-medium text-[#c9a227] transition-colors hover:bg-[#c9a227] hover:text-black"
                      data-testid="download-my-data"
                    >
                      <Download size={16} /> Download
                    </button>
                  </div>
                  <div className={`rounded-xl border p-5 ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-gray-50'}`}>
                    <h3 className="font-medium text-red-500">Delete my account</h3>
                    <p className={`mt-1 ${isDarkMode ? 'text-white/60' : 'text-gray-600'} text-sm`}>
                      Send a request through the contact form with the email of this account: the demo admin deletes it
                      with its orders and favourites.
                    </p>
                    <Link
                      to="/contact"
                      className="mt-4 inline-flex min-h-[44px] items-center rounded-lg border border-red-500/40 px-4 text-sm font-medium text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                    >
                      Contact form
                    </Link>
                  </div>
                  <p className={`text-xs ${isDarkMode ? 'text-white/40' : 'text-gray-500'}`}>
                    No payment method is stored: the demo checkout never asks for a card.
                  </p>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
