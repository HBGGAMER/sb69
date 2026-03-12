import { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { User, Package, Lock, Bell, CheckCircle, Clock, Truck, PackageCheck, XCircle } from 'lucide-react';
import { OrderStatus } from '@/types';

const statusSteps: { key: OrderStatus; label: string; icon: React.ReactNode }[] = [
  { key: 'pending', label: 'Order Placed', icon: <Clock className="w-4 h-4" /> },
  { key: 'confirmed', label: 'Confirmed', icon: <CheckCircle className="w-4 h-4" /> },
  { key: 'getting-packed', label: 'Getting Packed', icon: <Package className="w-4 h-4" /> },
  { key: 'on-the-way', label: 'On The Way', icon: <Truck className="w-4 h-4" /> },
  { key: 'delivered', label: 'Delivered', icon: <PackageCheck className="w-4 h-4" /> },
];

const getStatusIndex = (status: OrderStatus) => {
  if (status === 'cancelled') return -1;
  return statusSteps.findIndex(s => s.key === status);
};

const ProfilePage = () => {
  const { user, getUserOrders, changePassword, notifications, markNotificationRead } = useStore();
  const [tab, setTab] = useState<'orders' | 'password' | 'notifications'>('orders');
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  if (!user) return <Navigate to="/auth" />;

  const orders = getUserOrders();
  const userNotifications = notifications.filter(n => n.userId === user.id);

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (newPass !== confirmPass) {
      toast.error('Passwords do not match');
      return;
    }
    if (changePassword(oldPass, newPass)) {
      toast.success('Password changed successfully!');
      setOldPass('');
      setNewPass('');
      setConfirmPass('');
    } else {
      toast.error('Current password is incorrect');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Profile Header */}
        <div className="gradient-card rounded-2xl p-6 shadow-card mb-8 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">{user.name}</h1>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {[
            { key: 'orders' as const, label: 'My Orders', icon: <Package className="w-4 h-4" /> },
            { key: 'notifications' as const, label: `Notifications${userNotifications.filter(n => !n.read).length ? ` (${userNotifications.filter(n => !n.read).length})` : ''}`, icon: <Bell className="w-4 h-4" /> },
            { key: 'password' as const, label: 'Change Password', icon: <Lock className="w-4 h-4" /> },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all ${
                tab === t.key ? 'gradient-button' : 'bg-muted text-muted-foreground hover:bg-accent'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 && (
              <div className="text-center py-16">
                <Package className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground">No orders yet. Start shopping!</p>
              </div>
            )}
            {orders.map(order => {
              const currentIdx = getStatusIndex(order.status);
              const isCancelled = order.status === 'cancelled';

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="gradient-card rounded-xl p-6 shadow-card"
                >
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                    <div>
                      <h3 className="font-bold">{order.id}</h3>
                      <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      isCancelled ? 'bg-destructive/10 text-destructive' :
                      order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {isCancelled ? 'Cancelled' : statusSteps[currentIdx]?.label || order.status}
                    </span>
                  </div>

                  {/* Order Items with Images */}
                  <div className="space-y-3 mb-4">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-14 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">{item.selectedSize} · {item.selectedColor} · Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-semibold text-primary">₹${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Order Tracking Progress */}
                  {!isCancelled && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground mb-3">Order Tracking</p>
                      <div className="flex items-center justify-between relative">
                        <div className="absolute top-4 left-0 right-0 h-0.5 bg-muted" />
                        <div className="absolute top-4 left-0 h-0.5 bg-primary transition-all" style={{ width: `${(currentIdx / (statusSteps.length - 1)) * 100}%` }} />
                        {statusSteps.map((step, i) => (
                          <div key={step.key} className="relative flex flex-col items-center z-10">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all ${
                              i <= currentIdx ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                            }`}>
                              {step.icon}
                            </div>
                            <span className={`text-[10px] mt-1 text-center leading-tight ${i <= currentIdx ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                              {step.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isCancelled && (
                    <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-destructive">
                      <XCircle className="w-4 h-4" />
                      <span className="text-sm">This order has been cancelled</span>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-border flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <span className="font-bold text-primary">₹${(order.total - order.discount).toFixed(2)}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Notifications Tab */}
        {tab === 'notifications' && (
          <div className="space-y-3">
            {userNotifications.length === 0 && (
              <div className="text-center py-16">
                <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground">No notifications yet.</p>
              </div>
            )}
            {userNotifications.map(n => (
              <div
                key={n.id}
                onClick={() => !n.read && markNotificationRead(n.id)}
                className={`gradient-card rounded-xl p-4 shadow-card cursor-pointer transition-all ${!n.read ? 'border-l-4 border-primary' : 'opacity-70'}`}
              >
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(n.date).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}

        {/* Password Tab */}
        {tab === 'password' && (
          <div className="max-w-md">
            <div className="gradient-card rounded-2xl p-6 shadow-card">
              <h2 className="text-lg font-display font-bold mb-4">Change Password</h2>
              {user.isAdmin ? (
                <p className="text-sm text-muted-foreground">Admin password cannot be changed from here.</p>
              ) : (
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Current Password</label>
                    <input
                      type="password"
                      value={oldPass}
                      onChange={e => setOldPass(e.target.value)}
                      maxLength={128}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">New Password</label>
                    <input
                      type="password"
                      value={newPass}
                      onChange={e => setNewPass(e.target.value)}
                      maxLength={128}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Confirm New Password</label>
                    <input
                      type="password"
                      value={confirmPass}
                      onChange={e => setConfirmPass(e.target.value)}
                      maxLength={128}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>
                  <button type="submit" className="w-full gradient-button py-3 rounded-full font-semibold text-sm">
                    Update Password
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProfilePage;
