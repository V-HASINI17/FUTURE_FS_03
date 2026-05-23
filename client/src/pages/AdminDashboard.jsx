import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLogOut, FiMenu, FiX, FiPlus, FiEdit2, FiTrash2, FiCheck, FiClock, FiCalendar } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('reservations');
  const [reservations, setReservations] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(false);

  if (!admin) return <Navigate to="/admin/login" replace />;

  useEffect(() => {
    fetchReservations();
    fetchMenuItems();
  }, []);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/reservations');
      setReservations(data.data || []);
    } catch (err) {
      toast.error('Failed to load reservations');
    } finally {
      setLoading(false);
    }
  };

  const fetchMenuItems = async () => {
    try {
      const { data } = await API.get('/menu');
      setMenuItems(data.data || []);
    } catch (err) {
      toast.error('Failed to load menu items');
    }
  };

  const updateReservationStatus = async (id, status) => {
    try {
      await API.put(`/reservations/${id}/status`, { status });
      fetchReservations();
      toast.success(`Reservation marked as ${status}`);
    } catch (err) {
      toast.error('Failed to update reservation');
    }
  };

  const deleteReservation = async (id) => {
    if (!confirm('Delete this reservation?')) return;
    try {
      await API.delete(`/reservations/${id}`);
      fetchReservations();
      toast.success('Reservation deleted');
    } catch (err) {
      toast.error('Failed to delete reservation');
    }
  };

  const deleteMenuItem = async (id) => {
    if (!confirm('Delete this menu item?')) return;
    try {
      await API.delete(`/menu/${id}`);
      fetchMenuItems();
      toast.success('Menu item deleted');
    } catch (err) {
      toast.error('Failed to delete menu item');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('Logged out successfully');
  };

  const pendingReservations = reservations.filter(r => r.status === 'pending').length;
  const confirmedReservations = reservations.filter(r => r.status === 'confirmed').length;

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="bg-dark-900 border-r border-gold-500/10 fixed h-full z-40 flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gold-500/10">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="text-center flex-1">
                <p className="font-playfair text-xl font-bold gold-text">Aura</p>
                <p className="text-dark-50/50 text-xs">Admin</p>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-dark-50/50 hover:text-gold-400 p-2 rounded"
            >
              {sidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2">
          {[
            { id: 'reservations', label: 'Reservations', icon: FiCalendar },
            { id: 'menu', label: 'Menu', icon: FiPlus },
          ].map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === id
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'text-dark-50/60 hover:text-gold-400'
              }`}
              whileHover={{ x: 4 }}
            >
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && <span className="text-sm">{label}</span>}
            </motion.button>
          ))}
        </nav>

        {/* Logout */}
        <div className="border-t border-gold-500/10 p-4">
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm"
          >
            <FiLogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div
        className="flex-1 transition-all"
        style={{ marginLeft: sidebarOpen ? 280 : 80 }}
      >
        {/* Top Bar */}
        <div className="border-b border-gold-500/10 bg-dark-900/50 sticky top-0 z-30">
          <div className="px-8 py-4 flex items-center justify-between">
            <h1 className="font-playfair text-2xl text-cream">
              {activeTab === 'reservations' ? 'Reservations' : 'Menu Management'}
            </h1>
            <div className="flex items-center gap-4">
              <p className="text-dark-50/60 text-sm">Welcome, <span className="text-gold-400">{admin.name}</span></p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* Reservations Tab */}
            {activeTab === 'reservations' && (
              <motion.div
                key="reservations"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[
                    { label: 'Total Reservations', value: reservations.length, color: 'gold' },
                    { label: 'Pending', value: pendingReservations, color: 'orange' },
                    { label: 'Confirmed', value: confirmedReservations, color: 'green' },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="glass gold-border rounded-2xl p-6">
                      <p className="text-dark-50/60 text-sm mb-2">{label}</p>
                      <p className={`font-playfair text-4xl font-bold ${color === 'gold' ? 'gold-text' : color === 'orange' ? 'text-amber-400' : 'text-green-400'}`}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Reservations List */}
                {loading ? (
                  <div className="text-center py-12 text-dark-50/50">Loading...</div>
                ) : reservations.length === 0 ? (
                  <div className="text-center py-12 text-dark-50/50">No reservations yet</div>
                ) : (
                  <div className="space-y-4">
                    {reservations.map((res) => (
                      <motion.div
                        key={res._id}
                        layout
                        className="glass gold-border rounded-xl p-6"
                      >
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="font-playfair text-xl text-cream">{res.name}</h3>
                              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                res.status === 'pending' ? 'bg-orange-500/20 text-orange-400' :
                                res.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {res.status.toUpperCase()}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-dark-50/70">
                              <div>
                                <p className="text-dark-50/50 text-xs">Email</p>
                                <p>{res.email}</p>
                              </div>
                              <div>
                                <p className="text-dark-50/50 text-xs">Phone</p>
                                <p>{res.phone}</p>
                              </div>
                              <div>
                                <p className="text-dark-50/50 text-xs">Date & Time</p>
                                <p>{new Date(res.date).toLocaleDateString()} at {res.time}</p>
                              </div>
                              <div>
                                <p className="text-dark-50/50 text-xs">Guests</p>
                                <p>{res.guests} people</p>
                              </div>
                            </div>
                            {res.specialRequests && (
                              <p className="text-dark-50/60 text-sm mt-3 italic">Note: {res.specialRequests}</p>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-2">
                            {res.status === 'pending' && (
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => updateReservationStatus(res._id, 'confirmed')}
                                className="flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 text-green-400 px-4 py-2 rounded-lg transition-all text-sm"
                              >
                                <FiCheck size={16} /> Confirm
                              </motion.button>
                            )}
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => deleteReservation(res._id)}
                              className="flex items-center gap-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-lg transition-all text-sm"
                            >
                              <FiTrash2 size={16} /> Delete
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Menu Tab */}
            {activeTab === 'menu' && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-playfair text-2xl text-cream">Menu Items ({menuItems.length})</h2>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-gold text-sm flex items-center gap-2"
                  >
                    <FiPlus size={16} /> Add Item
                  </motion.button>
                </div>

                {menuItems.length === 0 ? (
                  <div className="text-center py-12 text-dark-50/50">No menu items</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {menuItems.map((item) => (
                      <motion.div
                        key={item._id}
                        layout
                        className="glass gold-border rounded-xl overflow-hidden"
                      >
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="font-playfair text-lg text-cream">{item.name}</h3>
                              <span className="text-xs text-gold-400">{item.category}</span>
                            </div>
                            {item.isFeatured && (
                              <span className="bg-gold-500 text-dark-950 text-xs font-bold px-2 py-1 rounded">Featured</span>
                            )}
                          </div>
                          <p className="text-dark-50/70 text-sm mb-4 line-clamp-2">{item.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-playfair text-2xl gold-text">${item.price.toFixed(2)}</span>
                            <div className="flex gap-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="text-gold-400 hover:text-gold-300 p-2 transition-all"
                              >
                                <FiEdit2 size={16} />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => deleteMenuItem(item._id)}
                                className="text-red-400 hover:text-red-300 p-2 transition-all"
                              >
                                <FiTrash2 size={16} />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
