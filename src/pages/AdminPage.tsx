import { useStore } from '@/context/StoreContext';
import { Navigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product, Coupon, Category, OrderStatus } from '@/types';
import { Plus, Trash2, Edit2, Package, Tag, ShoppingCart, X, FolderOpen, MessageSquare, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

type Tab = 'products' | 'coupons' | 'orders' | 'categories' | 'messages';

const ORDER_STATUSES: { value: OrderStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'getting-packed', label: 'Getting Packed' },
  { value: 'on-the-way', label: 'On The Way' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const AdminPage = () => {
  const {
    user, products, coupons, orders, categories, contactMessages,
    addProduct, updateProduct, deleteProduct,
    addCoupon, deleteCoupon, updateCoupon,
    updateOrderStatus,
    addCategory, updateCategory, deleteCategory,
  } = useStore();
  const [tab, setTab] = useState<Tab>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [couponForm, setCouponForm] = useState({ code: '', discountPercent: 10 });
  const [categoryForm, setCategoryForm] = useState({ name: '' });
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  if (!user?.isAdmin) return <Navigate to="/auth" />;

  const emptyProduct: Product = {
    id: `p-${Date.now()}`, name: '', price: 0, description: '', images: [''], sizes: ['S', 'M', 'L'], colors: [''], stock: 0, category: categories[0]?.slug || 'general',
  };

  const handleSaveProduct = (product: Product) => {
    if (!product.name.trim() || product.price <= 0) {
      toast.error('Name and valid price required');
      return;
    }
    if (editingProduct) {
      updateProduct(product);
      toast.success('Product updated');
    } else {
      addProduct({ ...product, id: `p-${Date.now()}` });
      toast.success('Product added');
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleSaveCategory = () => {
    const name = categoryForm.name.trim();
    if (!name) { toast.error('Enter category name'); return; }
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    if (editingCategory) {
      updateCategory({ ...editingCategory, name, slug });
      toast.success('Category updated');
    } else {
      if (categories.find(c => c.slug === slug)) { toast.error('Category already exists'); return; }
      addCategory({ id: slug, name, slug });
      toast.success('Category added');
    }
    setCategoryForm({ name: '' });
    setEditingCategory(null);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
    { key: 'categories', label: 'Categories', icon: <FolderOpen className="w-4 h-4" /> },
    { key: 'coupons', label: 'Coupons', icon: <Tag className="w-4 h-4" /> },
    { key: 'orders', label: `Orders (${orders.length})`, icon: <ShoppingCart className="w-4 h-4" /> },
    { key: 'messages', label: `Messages (${contactMessages.length})`, icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-display font-bold mb-6">
        Admin Dashboard
      </motion.h1>

      <div className="flex gap-2 mb-8 flex-wrap">
        {tabs.map(t => (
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

      {/* Products Tab */}
      {tab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">{products.length} Products</h2>
            <button
              onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
              className="gradient-button px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>
          <div className="grid gap-3">
            {products.map(p => (
              <div key={p.id} className="gradient-card rounded-xl p-4 shadow-card flex items-center gap-4">
                <img src={p.images[0]} alt={p.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate">{p.name}</h3>
                  <p className="text-xs text-muted-foreground">₹${p.price} · Stock: {p.stock} · {p.category}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingProduct(p); setShowProductForm(true); }} className="p-2 rounded-lg hover:bg-muted">
                    <Edit2 className="w-4 h-4 text-primary" />
                  </button>
                  <button onClick={() => { deleteProduct(p.id); toast.success('Deleted'); }} className="p-2 rounded-lg hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {showProductForm && (
            <ProductFormModal
              product={editingProduct || emptyProduct}
              categories={categories}
              onSave={handleSaveProduct}
              onClose={() => { setShowProductForm(false); setEditingProduct(null); }}
            />
          )}
        </div>
      )}

      {/* Categories Tab */}
      {tab === 'categories' && (
        <div>
          <div className="gradient-card rounded-xl p-4 shadow-card mb-4 flex gap-3 items-end flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <label className="text-xs font-medium block mb-1">{editingCategory ? 'Edit Category' : 'New Category'}</label>
              <input
                value={categoryForm.name}
                onChange={e => setCategoryForm({ name: e.target.value })}
                maxLength={50}
                placeholder="Category name"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm"
              />
            </div>
            <button onClick={handleSaveCategory} className="gradient-button px-4 py-2 rounded-lg text-sm font-semibold">
              {editingCategory ? 'Update' : 'Add'}
            </button>
            {editingCategory && (
              <button onClick={() => { setEditingCategory(null); setCategoryForm({ name: '' }); }} className="px-4 py-2 rounded-lg text-sm border border-border text-muted-foreground">
                Cancel
              </button>
            )}
          </div>
          <div className="grid gap-3">
            {categories.map(c => (
              <div key={c.id} className="gradient-card rounded-xl p-4 shadow-card flex items-center justify-between">
                <div>
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">({products.filter(p => p.category === c.slug).length} products)</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditingCategory(c); setCategoryForm({ name: c.name }); }} className="p-2 rounded-lg hover:bg-muted">
                    <Edit2 className="w-4 h-4 text-primary" />
                  </button>
                  <button onClick={() => { deleteCategory(c.id); toast.success('Category deleted'); }} className="p-2 rounded-lg hover:bg-destructive/10">
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Coupons Tab */}
      {tab === 'coupons' && (
        <div>
          <div className="gradient-card rounded-xl p-4 shadow-card mb-4 flex gap-3 items-end flex-wrap">
            <div>
              <label className="text-xs font-medium block mb-1">Code</label>
              <input
                value={couponForm.code}
                onChange={e => setCouponForm(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                maxLength={20}
                className="px-3 py-2 rounded-lg border border-input bg-background text-sm w-40"
              />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1">Discount %</label>
              <input
                type="number"
                value={couponForm.discountPercent}
                onChange={e => setCouponForm(prev => ({ ...prev, discountPercent: Number(e.target.value) }))}
                min={1} max={100}
                className="px-3 py-2 rounded-lg border border-input bg-background text-sm w-24"
              />
            </div>
            <button
              onClick={() => {
                if (!couponForm.code.trim()) { toast.error('Enter code'); return; }
                addCoupon({ ...couponForm, code: couponForm.code.trim(), active: true });
                setCouponForm({ code: '', discountPercent: 10 });
                toast.success('Coupon added');
              }}
              className="gradient-button px-4 py-2 rounded-lg text-sm font-semibold"
            >
              Add Coupon
            </button>
          </div>
          <div className="grid gap-3">
            {coupons.map(c => (
              <div key={c.code} className="gradient-card rounded-xl p-4 shadow-card flex items-center justify-between">
                <div>
                  <span className="font-bold text-primary">{c.code}</span>
                  <span className="text-sm text-muted-foreground ml-2">— {c.discountPercent}% off</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateCoupon({ ...c, active: !c.active })}
                    className={`text-xs px-3 py-1 rounded-full font-medium ${c.active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}
                  >
                    {c.active ? 'Active' : 'Inactive'}
                  </button>
                  <button onClick={() => { deleteCoupon(c.code); toast.success('Deleted'); }} className="text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="grid gap-4">
          {orders.length === 0 && <p className="text-muted-foreground text-center py-10">No orders yet.</p>}
          {orders.map(order => (
            <div key={order.id} className="gradient-card rounded-xl p-5 shadow-card">
              <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                <div>
                  <h3 className="font-bold text-sm">{order.id}</h3>
                  <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <select
                  value={order.status}
                  onChange={e => {
                    updateOrderStatus(order.id, e.target.value as OrderStatus);
                    toast.success(`Order ${order.id} status updated to ${e.target.value}`);
                  }}
                  className="px-3 py-1 rounded-lg border border-input bg-background text-sm"
                >
                  {ORDER_STATUSES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              {/* Order Items with Images */}
              <div className="space-y-3 mb-4 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Order Items</p>
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-14 h-16 rounded-lg object-cover border border-border" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Size: {item.selectedSize} · Color: {item.selectedColor}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity} · ${item.product.price.toFixed(2)} each</p>
                    </div>
                    <span className="text-sm font-bold text-primary">₹${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Customer Info */}
              <div className="text-sm text-muted-foreground space-y-1 p-3 bg-muted/50 rounded-lg">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Customer Details</p>
                <p className="flex items-center gap-2"><strong>Name:</strong> {order.customer.fullName}</p>
                <p className="flex items-center gap-2"><Mail className="w-3 h-3" /> {order.customer.email}</p>
                <p className="flex items-center gap-2"><Phone className="w-3 h-3" /> {order.customer.phone}</p>
                <p><strong>Address:</strong> {order.customer.address}, {order.customer.city}, {order.customer.state} {order.customer.zipCode}</p>
              </div>

              <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
                <div className="text-sm">
                  <span className="text-muted-foreground">Total: </span>
                  <span className="font-bold text-primary">₹${(order.total - order.discount).toFixed(2)}</span>
                  {order.couponCode && <span className="ml-2 text-xs text-muted-foreground">(Coupon: {order.couponCode})</span>}
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  order.status === 'cancelled' ? 'bg-destructive/10 text-destructive' :
                  order.status === 'delivered' ? 'bg-primary/10 text-primary' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {ORDER_STATUSES.find(s => s.value === order.status)?.label || order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Messages Tab */}
      {tab === 'messages' && (
        <div className="grid gap-4">
          {contactMessages.length === 0 && <p className="text-muted-foreground text-center py-10">No messages yet.</p>}
          {contactMessages.map(msg => (
            <div key={msg.id} className="gradient-card rounded-xl p-5 shadow-card">
              <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                <h3 className="font-bold text-sm">{msg.name}</h3>
                <span className="text-xs text-muted-foreground">{new Date(msg.date).toLocaleString()}</span>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p className="flex items-center gap-2"><Mail className="w-3 h-3" /> {msg.email}</p>
                <p className="flex items-center gap-2"><Phone className="w-3 h-3" /> {msg.phone}</p>
                <p className="mt-2 p-3 bg-muted/50 rounded-lg">{msg.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Product Form Modal Component
const ProductFormModal = ({ product, categories, onSave, onClose }: { product: Product; categories: Category[]; onSave: (p: Product) => void; onClose: () => void }) => {
  const [form, setForm] = useState<Product>({ ...product });

  return (
    <div className="fixed inset-0 z-50 bg-foreground/50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-background rounded-2xl p-6 max-w-lg w-full shadow-elevated max-h-[85vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-display font-bold">{product.name ? 'Edit Product' : 'Add Product'}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-muted-foreground" /></button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium block mb-1">Name</label>
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} maxLength={200}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium block mb-1">Price</label>
              <input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: Number(e.target.value) }))} step="0.01"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1">Original Price</label>
              <input type="number" value={form.originalPrice || ''} onChange={e => setForm(p => ({ ...p, originalPrice: Number(e.target.value) || undefined }))} step="0.01"
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Description</label>
            <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} maxLength={1000} rows={3}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm resize-none" />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1">Image URLs (comma separated)</label>
            <input value={form.images.join(', ')} onChange={e => setForm(p => ({ ...p, images: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium block mb-1">Sizes (comma separated)</label>
              <input value={form.sizes.join(', ')} onChange={e => setForm(p => ({ ...p, sizes: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1">Colors (comma separated)</label>
              <input value={form.colors.join(', ')} onChange={e => setForm(p => ({ ...p, colors: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium block mb-1">Stock</label>
              <input type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: Number(e.target.value) }))}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium block mb-1">Category</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm">
                {categories.map(c => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured || false} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))}
              className="rounded border-input" id="featured" />
            <label htmlFor="featured" className="text-sm">Featured product</label>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={() => onSave(form)} className="flex-1 gradient-button py-2.5 rounded-full text-sm font-semibold">Save</button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-full text-sm border border-border text-muted-foreground hover:bg-muted">Cancel</button>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminPage;
