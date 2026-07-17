"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingCart, User, Menu, X, Mail, Lock, ChevronDown, Heart, Eye, EyeOff, LogOut, UserCircle, ArrowRight, MessageSquare } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { fetchApi } from '../lib/api';

const Header = () => {
  const pathname = usePathname();
  const { getCartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, login, signup, signInWithGoogle, logout, showAuthModal, openAuthModal, closeAuthModal } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [authError, setAuthError] = useState("");
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const data = await fetchApi('/api/categories');
        setCategories(data);
      } catch (err) { console.error(err); }
    };
    fetchCats();
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError(""); setIsAuthLoading(true);
    try {
      if (isSignUp) await signup(e.target.email.value, e.target.password.value, e.target.name.value);
      else await login(e.target.email.value, e.target.password.value);
      closeAuthModal();
    } catch (err) { 
      setAuthError(err.message);
    }
    finally { setIsAuthLoading(false); }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(""); setIsAuthLoading(true);
    try {
      await signInWithGoogle();
      closeAuthModal();
    } catch (err) {
      setAuthError("Google sign-in failed.");
    }
    finally { setIsAuthLoading(false); }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[100] bg-white border-b border-gray-100 h-20 flex items-center text-black">
      <nav className="container mx-auto px-6 lg:px-20 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex-1">
          <Link href="/" className="inline-block">
            <span className="text-3xl font-playfair italic font-bold tracking-tight uppercase text-black">
              Zara
            </span>
          </Link>
        </div>

        {/* NAVIGATION */}
        <ul className={`flex list-none flex-col md:flex-row gap-10 md:gap-10 fixed md:static top-20 md:top-0 left-0 w-full md:w-auto h-[calc(100vh-80px)] md:h-auto bg-white items-start md:items-center justify-start md:justify-center pt-8 md:pt-0 px-8 md:px-0 transition-all duration-300 z-[100] ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 hidden md:flex'}`}>
          <li className="flex flex-col md:flex-row gap-10">
            <Link href="/" className="text-[13px] uppercase tracking-[0.2px] font-medium text-[#393940] hover:text-black transition-colors py-2">Home</Link>
            <div className="relative group/cat">
              <button className="flex items-center gap-1.5 text-[13px] uppercase tracking-[0.2px] font-medium text-[#393940] hover:text-black transition-colors py-2 outline-none">
                Categories <ChevronDown size={12} className="transition-transform duration-300 group-hover/cat:rotate-180" />
              </button>
              <div className="absolute top-full left-0 w-60 bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover/cat:opacity-100 group-hover/cat:visible transition-all duration-300 z-[100] p-6 flex flex-col gap-4">
                {categories.map((cat) => (
                  <Link 
                    key={cat.slug}
                    href={`/categories/${cat.slug}`} 
                    className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 hover:text-black transition-all flex items-center"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/products" className="text-[13px] uppercase tracking-[0.2px] font-medium text-[#393940] hover:text-black transition-colors py-2">Collections</Link>
            <Link href="#footer" className="text-[13px] uppercase tracking-[0.2px] font-medium text-[#393940] hover:text-black transition-colors py-2">Contact</Link>
          </li>
        </ul>

        {/* ACTIONS */}
        <div className="flex-1 flex items-center justify-end gap-6">
          <Link href="/wishlist" className="relative text-black hover:text-zinc-600 transition-colors" aria-label="Wishlist">
            <Heart size={20} strokeWidth={1.5} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link href="/cart" className="relative text-black hover:text-neutral-400 transition-colors" aria-label="Cart">
            <ShoppingCart size={20} strokeWidth={1.5} />
            {getCartCount() > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {getCartCount()}
              </span>
            )}
          </Link>
          <button className="group" onClick={openAuthModal}>
            <div className="flex items-center justify-center w-10 h-10 bg-neutral-50 rounded-full group-hover:bg-black group-hover:text-white transition-all border border-gray-100 overflow-hidden">
              {user?.photoURL ? (
                <Image src={user.photoURL} alt={user.displayName || ""} width={40} height={40} className="rounded-full object-cover" />
              ) : user ? (
                <span className="text-[14px] font-bold uppercase">{user.displayName ? user.displayName[0] : user.email[0]}</span>
              ) : (
                <User size={18} strokeWidth={1.5} />
              )}
            </div>
          </button>
          <button className="md:hidden text-black" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {showAuthModal && (
        <div className="fixed inset-0 bg-black/40 z-[200] flex items-center justify-center p-4" onClick={closeAuthModal}>
           <div className="bg-white w-full max-w-[440px] shadow-2xl p-12 relative" onClick={e => e.stopPropagation()}>
             <button className="absolute top-8 right-8 text-neutral-300 hover:text-black transition-colors" onClick={closeAuthModal}><X size={24} /></button>
             {user ? (
               <div className="space-y-8 text-center">
                 <div className="w-24 h-24 rounded-full bg-black text-white flex items-center justify-center text-4xl font-bold mx-auto overflow-hidden">
                   {user.photoURL ? (
                     <Image src={user.photoURL} alt="" width={96} height={96} className="object-cover" />
                   ) : (
                     user.displayName ? user.displayName[0] : user.email[0]
                   )}
                 </div>
                 <div className="space-y-2">
                   <p className="text-xl font-bold text-black uppercase tracking-tight">{user.displayName || "User"}</p>
                   <p className="text-xs text-neutral-400 font-medium">{user.email}</p>
                 </div>
                 <button onClick={() => { logout(); closeAuthModal(); }} className="w-full bg-black text-white py-5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all">
                   Logout Account
                 </button>
               </div>
             ) : (
               <div className="text-center space-y-8">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold uppercase tracking-tight text-black">{isSignUp ? "Join Us" : "Welcome Back"}</h4>
                    <p className="text-xs text-neutral-400 font-medium uppercase tracking-widest">{isSignUp ? "Create your boutique profile" : "Sign in to your account"}</p>
                  </div>
                  <form onSubmit={handleAuth} className="space-y-4 text-left">
                     {isSignUp && <input type="text" name="name" placeholder="FULL NAME" className="w-full bg-neutral-50 p-5 text-xs font-bold uppercase tracking-widest outline-none border border-gray-100 focus:border-black transition-all" required />}
                     <input type="email" name="email" placeholder="EMAIL ADDRESS" className="w-full bg-neutral-50 p-5 text-xs font-bold uppercase tracking-widest outline-none border border-gray-100 focus:border-black transition-all" required />
                     <div className="relative">
                         <input type={showPassword ? "text" : "password"} name="password" placeholder="PASSWORD" className="w-full bg-neutral-50 p-5 pr-14 text-xs font-bold uppercase tracking-widest outline-none border border-gray-100 focus:border-black transition-all" required minLength={6} />
                         <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-black transition-colors">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
                     </div>
                     {authError && <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest px-2">⚠ {authError}</div>}
                     <button type="submit" disabled={isAuthLoading} className="w-full bg-black text-white py-5 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-all disabled:opacity-50 shadow-xl">{isAuthLoading ? "Processing..." : (isSignUp ? "Sign Up" : "Sign In")}</button>
                  </form>
                  <div className="flex items-center gap-6 py-2">
                    <div className="flex-1 h-[1px] bg-gray-100"></div>
                    <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest">Or</span>
                    <div className="flex-1 h-[1px] bg-gray-100"></div>
                  </div>
                  <button onClick={handleGoogleSignIn} disabled={isAuthLoading} className="w-full flex items-center justify-center gap-4 bg-white border border-gray-100 py-4 hover:border-black transition-all group">
                    <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/><path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/></svg>
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-500 group-hover:text-black transition-colors">Continue with Google</span>
                  </button>
               </div>
             )}
           </div>
        </div>
      )}
    </header>
  );
};

export default Header;
