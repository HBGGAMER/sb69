import { Link } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Sparkles, Scissors } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { cart, user, logout } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/tailoring', label: 'Tailoring', icon: <Scissors className="w-3.5 h-3.5" /> },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="text-xl font-display font-bold text-gradient">Shine Boutique</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className="text-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1">
              {link.icon}
              {link.label}
            </Link>
          ))}
          {user?.isAdmin && (
            <Link to="/admin" className="text-foreground/70 hover:text-primary transition-colors">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-muted transition-colors">
            <ShoppingBag className="w-5 h-5 text-foreground/70" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-button text-[10px] flex items-center justify-center font-bold">
                {itemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/profile" className="text-sm text-foreground/70 hover:text-primary transition-colors inline-flex items-center gap-1">
                <User className="w-4 h-4" />
                {user.name}
              </Link>
              <button onClick={logout} className="text-xs text-primary hover:underline">Logout</button>
            </div>
          ) : (
            <Link to="/auth" className="hidden md:flex items-center gap-1 text-sm text-foreground/70 hover:text-primary transition-colors">
              <User className="w-4 h-4" />
              Login
            </Link>
          )}

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border bg-background"
          >
            <div className="p-4 flex flex-col gap-3">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="py-2 text-foreground/70 inline-flex items-center gap-2">
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              {user?.isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)} className="py-2 text-foreground/70">Admin</Link>
              )}
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="py-2 text-foreground/70">My Profile</Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="py-2 text-primary text-left">Logout ({user.name})</button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setMobileOpen(false)} className="py-2 text-primary">Login / Signup</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
