import React, { useState, useRef } from 'react';
import {
  User,
  LogOut,
  Heart,
  ShoppingBag,
  MapPin,
  Camera,
  UserCircle,
  Save,
  ShieldCheck,
  Clock,
  Lock,
  Mail,
  UserPlus,
  LogIn,
  ChevronRight,
} from 'lucide-react';
import { ORDER_STATUSES } from '../constants';

export const ProfilePage = ({
  userProfile,
  setUserProfile,
  orders,
  wishlist,
  products,
  setRole,
  setSelectedProduct,
  allUsers = [],
  setAllUsers,
}: any) => {
  const [activeTab, setActiveTab] = useState<
    'orders' | 'wishlist' | 'settings'
  >('orders');
  const [isRegistering, setIsRegistering] = useState(false);

  // Поля формы
  const [authForm, setAuthForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- ЛОГИКА ВХОДА И РЕГИСТРАЦИИ ---
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();

    if (isRegistering) {
      // 1. Проверка: занят ли ник или почта (без учета регистра)
      const userExists = allUsers.find(
        (u: any) =>
          u.email.toLowerCase() === authForm.email.toLowerCase() ||
          u.username.toLowerCase() === authForm.username.toLowerCase()
      );

      if (userExists) {
        alert('Ошибка: Пользователь с таким именем или Email уже существует!');
        return;
      }

      // 2. Создаем нового пользователя
      const newUser = {
        ...authForm,
        id: Date.now(),
        avatar: null,
        address: '',
        // Если ник s3kond — даем админа
        role: authForm.username.toLowerCase() === 's3kond' ? 'admin' : 'user',
      };

      setAllUsers([...allUsers, newUser]);
      setUserProfile(newUser);
      if (newUser.role === 'admin') setRole('admin');
      alert('Регистрация успешна!');
    } else {
      // ВХОД: ищем по Username ИЛИ Email
      const user = allUsers.find(
        (u: any) =>
          (u.username.toLowerCase() === authForm.email.toLowerCase() ||
            u.email.toLowerCase() === authForm.email.toLowerCase()) &&
          u.password === authForm.password
      );

      if (user) {
        setUserProfile(user);
        if (user.role === 'admin') setRole('admin');
      } else {
        alert('Неверный логин (Username/Email) или пароль');
      }
    }
  };

  // --- ЭКРАН ВХОДА / РЕГИСТРАЦИИ ---
  if (!userProfile) {
    return (
      <div className="p-6 pb-40 flex flex-col items-center justify-center min-h-[70vh] animate-in fade-in zoom-in duration-300">
        <div className="w-full max-w-md bg-zinc-900/40 p-10 rounded-[3.5rem] border border-white/10 backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-col items-center mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.2rem] flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(37,99,235,0.3)]">
              {isRegistering ? (
                <UserPlus size={32} className="text-white" />
              ) : (
                <LogIn size={32} className="text-white" />
              )}
            </div>
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white">
              {isRegistering ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-2">
              {isRegistering
                ? 'Join the exclusive club'
                : 'Access your dashboard'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {isRegistering && (
              <div className="relative">
                <User
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
                  size={16}
                />
                <input
                  required
                  type="text"
                  placeholder="Username (Ник)"
                  className="w-full bg-black/50 p-5 pl-14 rounded-2xl border border-white/5 text-xs font-bold text-white outline-none focus:border-blue-500/50 transition-all"
                  onChange={(e) =>
                    setAuthForm({ ...authForm, username: e.target.value })
                  }
                />
              </div>
            )}

            <div className="relative">
              {isRegistering ? (
                <Mail
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
                  size={16}
                />
              ) : (
                <User
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
                  size={16}
                />
              )}
              <input
                required
                type="text"
                placeholder={
                  isRegistering ? 'Email Address' : 'Username or Email'
                }
                className="w-full bg-black/50 p-5 pl-14 rounded-2xl border border-white/5 text-xs font-bold text-white outline-none focus:border-blue-500/50 transition-all"
                onChange={(e) =>
                  setAuthForm({ ...authForm, email: e.target.value })
                }
              />
            </div>

            <div className="relative">
              <Lock
                className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500"
                size={16}
              />
              <input
                required
                type="password"
                placeholder="Password"
                className="w-full bg-black/50 p-5 pl-14 rounded-2xl border border-white/5 text-xs font-bold text-white outline-none focus:border-blue-500/50 transition-all"
                onChange={(e) =>
                  setAuthForm({ ...authForm, password: e.target.value })
                }
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 py-6 rounded-2xl font-black uppercase italic text-sm text-white shadow-xl shadow-blue-600/20 active:scale-95 transition-all mt-4"
            >
              {isRegistering ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="w-full mt-8 text-[9px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors"
          >
            {isRegistering
              ? 'Already have an account? Login'
              : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    );
  }

  // --- ЭКРАН ЛИЧНОГО КАБИНЕТА ---
  const myOrders = orders.filter(
    (o: any) =>
      o.customerEmail === userProfile?.email ||
      o.customerName === userProfile?.username
  );
  const myWishlist = products.filter((p: any) => wishlist.includes(p.id));

  return (
    <div className="p-6 pb-40 space-y-8 animate-in fade-in">
      {/* User Header */}
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="relative">
          <div className="w-24 h-24 bg-zinc-900 rounded-[2.5rem] border-4 border-blue-600 overflow-hidden flex items-center justify-center shadow-2xl shadow-blue-600/10">
            {userProfile.avatar ? (
              <img
                src={userProfile.avatar}
                className="w-full h-full object-cover"
              />
            ) : (
              <UserCircle size={48} className="text-zinc-700" />
            )}
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute -bottom-1 -right-1 bg-blue-600 p-2.5 rounded-xl border-4 border-[#0a0a0a] text-white hover:scale-110 transition-transform"
          >
            <Camera size={14} />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            hidden
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () =>
                  setUserProfile({
                    ...userProfile,
                    avatar: reader.result as string,
                  });
                reader.readAsDataURL(file);
              }
            }}
          />
        </div>

        <div>
          <h2 className="text-2xl font-black uppercase italic flex items-center justify-center gap-2 tracking-tighter text-white">
            {userProfile.username}
            {userProfile.role === 'admin' && (
              <ShieldCheck className="text-blue-500" size={20} />
            )}
          </h2>
          <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mt-1">
            {userProfile.email}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-zinc-900/50 p-1.5 rounded-[2rem] border border-white/5 shadow-inner">
        {(['orders', 'wishlist', 'settings'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-grow py-4 rounded-[1.5rem] text-[9px] font-black uppercase tracking-widest transition-all ${
              activeTab === t
                ? 'bg-blue-600 shadow-lg text-white'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {myOrders.length > 0 ? (
              myOrders.map((o: any) => (
                <div
                  key={o.id}
                  className="bg-zinc-900/40 p-6 rounded-[2.5rem] border border-white/5 flex justify-between items-center group hover:border-blue-500/30 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase text-blue-500 tracking-tighter">
                      #{o.id.toString().slice(-6)}
                    </p>
                    <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-widest">
                      {o.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-[9px] font-black uppercase mb-1 ${
                        ORDER_STATUSES.find((s) => s.id === o.status)?.color ||
                        'text-white'
                      }`}
                    >
                      {ORDER_STATUSES.find((s) => s.id === o.status)?.label ||
                        'Processing'}
                    </p>
                    <p className="text-sm font-black italic text-white">
                      ${o.total}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center opacity-20">
                <ShoppingBag size={40} className="mx-auto mb-4" />
                <p className="text-[10px] font-black uppercase tracking-widest">
                  No orders found
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="grid grid-cols-2 gap-4">
            {myWishlist.length > 0 ? (
              myWishlist.map((p: any) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedProduct(p)}
                  className="bg-zinc-900/40 p-4 rounded-[2.5rem] border border-white/5 active:scale-95 transition-all cursor-pointer group"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-3 aspect-square">
                    <img
                      src={p.images[0]}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    />
                  </div>
                  <p className="text-[9px] font-black uppercase truncate text-center text-zinc-400 group-hover:text-white transition-colors">
                    {p.name}
                  </p>
                </div>
              ))
            ) : (
              <div className="col-span-2 py-20 text-center opacity-20">
                <Heart size={40} className="mx-auto mb-4" />
                <p className="text-[10px] font-black uppercase tracking-widest">
                  Your wishlist is empty
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-zinc-900/40 p-8 rounded-[3rem] border border-white/10 space-y-6 shadow-xl">
            <div className="space-y-3">
              <label className="text-[8px] font-black text-zinc-600 uppercase ml-2 tracking-widest flex items-center gap-2">
                <MapPin size={10} /> Default Shipping Address
              </label>
              <textarea
                value={userProfile.address}
                onChange={(e) =>
                  setUserProfile({ ...userProfile, address: e.target.value })
                }
                className="w-full bg-black/50 p-6 rounded-2xl border border-white/5 text-xs font-bold text-white outline-none h-32 focus:border-blue-500/50 transition-all resize-none"
                placeholder="Enter your street, house, apartment and city..."
              />
            </div>
            <button className="w-full bg-white/5 hover:bg-white/10 py-5 rounded-2xl font-black uppercase text-[10px] text-white flex items-center justify-center gap-2 transition-all active:scale-95">
              <Save size={14} /> Save Profile Changes
            </button>
          </div>
        )}
      </div>

      {/* Sign Out */}
      <button
        onClick={() => {
          setUserProfile(null);
          setRole(null);
        }}
        className="w-full py-6 border border-red-500/20 text-red-500 rounded-[2rem] font-black uppercase text-[10px] flex items-center justify-center gap-2 hover:bg-red-500/5 active:scale-95 transition-all mt-10"
      >
        <LogOut size={16} /> Sign Out Account
      </button>
    </div>
  );
};
