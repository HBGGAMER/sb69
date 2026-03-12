import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, Coupon, Order, User, OrderStatus, Category, ContactMessage, Notification } from '@/types';
import { sampleProducts, sampleCoupons, defaultCategories } from '@/data/products';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  coupons: Coupon[];
  orders: Order[];
  user: User | null;
  appliedCoupon: Coupon | null;
  categories: Category[];
  notifications: Notification[];
  addToCart: (product: Product, size: string, color: string, qty?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQty: (productId: string, size: string, color: string, qty: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  placeOrder: (customer: Order['customer']) => Order;
  login: (email: string, password: string) => boolean;
  signup: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  changePassword: (oldPassword: string, newPassword: string) => boolean;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addCoupon: (coupon: Coupon) => void;
  updateCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addCategory: (cat: Category) => void;
  updateCategory: (cat: Category) => void;
  deleteCategory: (id: string) => void;
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'date'>) => void;
  contactMessages: ContactMessage[];
  getUserOrders: () => Order[];
  markNotificationRead: (id: string) => void;
  cartTotal: number;
  cartDiscount: number;
  cartFinalTotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const ADMIN_USER: User = { id: 'admin', email: 'admin@shine.com', name: 'Admin', isAdmin: true };

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(() => loadFromStorage('shine_products', sampleProducts));
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage('shine_cart', []));
  const [coupons, setCoupons] = useState<Coupon[]>(() => loadFromStorage('shine_coupons', sampleCoupons));
  const [orders, setOrders] = useState<Order[]>(() => loadFromStorage('shine_orders', []));
  const [user, setUser] = useState<User | null>(() => loadFromStorage('shine_user', null));
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [categories, setCategories] = useState<Category[]>(() => loadFromStorage('shine_categories', defaultCategories));
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => loadFromStorage('shine_contacts', []));
  const [notifications, setNotifications] = useState<Notification[]>(() => loadFromStorage('shine_notifications', []));

  useEffect(() => { localStorage.setItem('shine_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('shine_cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('shine_coupons', JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem('shine_orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('shine_user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('shine_categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('shine_contacts', JSON.stringify(contactMessages)); }, [contactMessages]);
  useEffect(() => { localStorage.setItem('shine_notifications', JSON.stringify(notifications)); }, [notifications]);

  const addToCart = (product: Product, size: string, color: string, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
            ? { ...i, quantity: Math.min(i.quantity + qty, product.stock) }
            : i
        );
      }
      return [...prev, { product, quantity: qty, selectedSize: size, selectedColor: color }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart(prev => prev.filter(i => !(i.product.id === productId && i.selectedSize === size && i.selectedColor === color)));
  };

  const updateCartQty = (productId: string, size: string, color: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId, size, color);
    setCart(prev => prev.map(i =>
      i.product.id === productId && i.selectedSize === size && i.selectedColor === color
        ? { ...i, quantity: Math.min(qty, i.product.stock) }
        : i
    ));
  };

  const clearCart = () => { setCart([]); setAppliedCoupon(null); };

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const cartDiscount = appliedCoupon ? cartTotal * (appliedCoupon.discountPercent / 100) : 0;
  const cartFinalTotal = cartTotal - cartDiscount;

  const applyCoupon = (code: string) => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.active);
    if (coupon) { setAppliedCoupon(coupon); return true; }
    return false;
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const placeOrder = (customer: Order['customer']): Order => {
    const order: Order = {
      id: `ORD-${Date.now()}`,
      items: [...cart],
      total: cartTotal,
      discount: cartDiscount,
      couponCode: appliedCoupon?.code,
      customer,
      paymentMethod: 'cod',
      status: 'pending',
      date: new Date().toISOString(),
      userId: user?.id,
    };
    setOrders(prev => [order, ...prev]);
    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(i => i.product.id === p.id);
      return cartItem ? { ...p, stock: Math.max(0, p.stock - cartItem.quantity) } : p;
    }));
    clearCart();
    return order;
  };

  const login = (email: string, password: string): boolean => {
    if (email === 'admin@shine.com' && password === 'shineadmin786') {
      setUser(ADMIN_USER);
      return true;
    }
    const users = loadFromStorage<{ email: string; password: string; name: string }[]>('shine_users', []);
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser({ id: found.email, email: found.email, name: found.name, isAdmin: false });
      return true;
    }
    return false;
  };

  const signup = (email: string, password: string, name: string): boolean => {
    const users = loadFromStorage<{ email: string; password: string; name: string }[]>('shine_users', []);
    if (users.find(u => u.email === email)) return false;
    users.push({ email, password, name });
    localStorage.setItem('shine_users', JSON.stringify(users));
    setUser({ id: email, email, name, isAdmin: false });
    return true;
  };

  const logout = () => setUser(null);

  const changePassword = (oldPassword: string, newPassword: string): boolean => {
    if (!user || user.isAdmin) return false;
    const users = loadFromStorage<{ email: string; password: string; name: string }[]>('shine_users', []);
    const idx = users.findIndex(u => u.email === user.email && u.password === oldPassword);
    if (idx === -1) return false;
    users[idx].password = newPassword;
    localStorage.setItem('shine_users', JSON.stringify(users));
    return true;
  };

  const addProduct = (product: Product) => setProducts(prev => [...prev, product]);
  const updateProduct = (product: Product) => setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));
  const addCoupon = (coupon: Coupon) => setCoupons(prev => [...prev, coupon]);
  const updateCoupon = (coupon: Coupon) => setCoupons(prev => prev.map(c => c.code === coupon.code ? coupon : c));
  const deleteCoupon = (code: string) => setCoupons(prev => prev.filter(c => c.code !== code));

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    // Create notification for user when order is confirmed
    if (status === 'confirmed') {
      const order = orders.find(o => o.id === orderId);
      if (order?.userId) {
        const notification: Notification = {
          id: `notif-${Date.now()}`,
          userId: order.userId,
          message: `Your order ${orderId} has been confirmed! You can track your order on our website. For any questions, contact us via WhatsApp.`,
          date: new Date().toISOString(),
          read: false,
        };
        setNotifications(prev => [notification, ...prev]);
      }
    }
  };

  const addCategory = (cat: Category) => setCategories(prev => [...prev, cat]);
  const updateCategory = (cat: Category) => setCategories(prev => prev.map(c => c.id === cat.id ? cat : c));
  const deleteCategory = (id: string) => setCategories(prev => prev.filter(c => c.id !== id));

  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'date'>) => {
    const newMsg: ContactMessage = { ...msg, id: `msg-${Date.now()}`, date: new Date().toISOString() };
    setContactMessages(prev => [newMsg, ...prev]);
  };

  const getUserOrders = () => {
    if (!user) return [];
    if (user.isAdmin) return orders;
    return orders.filter(o => o.userId === user.id);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <StoreContext.Provider value={{
      products, cart, coupons, orders, user, appliedCoupon, categories, notifications,
      addToCart, removeFromCart, updateCartQty, clearCart,
      applyCoupon, removeCoupon, placeOrder,
      login, signup, logout, changePassword,
      addProduct, updateProduct, deleteProduct,
      addCoupon, updateCoupon, deleteCoupon, updateOrderStatus,
      addCategory, updateCategory, deleteCategory,
      submitContactMessage, contactMessages,
      getUserOrders, markNotificationRead,
      cartTotal, cartDiscount, cartFinalTotal,
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
