import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Settings,
  Home,
  X,
  Image as ImageIcon,
  ExternalLink,
  CheckCircle2,
  Heart,
} from 'lucide-react';

import { HomePage } from './components/Home';
import { AdminPanel } from './components/AdminPanel';
import { ProfilePage } from './components/Profile';
import { CartModal } from './components/Cart';

export default function App() {
  // --- СОСТОЯНИЯ И ХРАНИЛИЩЕ ---
  const [role, setRole] = useState<string | null>(
    localStorage.getItem('role_v5')
  );
  const [products, setProducts] = useState<any[]>(() =>
    JSON.parse(localStorage.getItem('db_p_v5') || '[]')
  );
  const [orders, setOrders] = useState<any[]>(() =>
    JSON.parse(localStorage.getItem('db_o_v5') || '[]')
  );
  const [wishlist, setWishlist] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem('db_w_v5') || '[]')
  );
  const [userProfile, setUserProfile] = useState(() =>
    JSON.parse(localStorage.getItem('db_u_v5') || 'null')
  );

  // Добавляем список всех пользователей для проверки при регистрации/входе
  const [allUsers, setAllUsers] = useState<any[]>(() =>
    JSON.parse(localStorage.getItem('db_all_users_v5') || '[]')
  );

  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);

  // --- ЭФФЕКТ СОХРАНЕНИЯ ДАННЫХ ---
  useEffect(() => {
    localStorage.setItem('db_p_v5', JSON.stringify(products));
    localStorage.setItem('db_o_v5', JSON.stringify(orders));
    localStorage.setItem('db_w_v5', JSON.stringify(wishlist));
    localStorage.setItem('db_u_v5', JSON.stringify(userProfile));
    localStorage.setItem('db_all_users_v5', JSON.stringify(allUsers)); // Сохраняем базу юзеров

    if (role) localStorage.setItem('role_v5', role);
    else localStorage.removeItem('role_v5');
  }, [products, orders, wishlist, userProfile, role, allUsers]);

  const onOrder = (data: any) => {
    setProducts(
      products.map((p) => {
        const item = cart.find((c) => c.id === p.id);
        return item ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p;
      })
    );
    setOrders([data, ...orders]);
    setCart([]);
    setIsCartOpen(false);
    setOrderSuccess(data);
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-white pb-32">
        {/* Success Modal */}
        {orderSuccess && (
          <div className="fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center p-6 backdrop-blur-xl">
            <div className="bg-zinc-900 p-10 rounded-[3rem] text-center border border-white/10 shadow-2xl">
              <CheckCircle2 size={50} className="text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-black uppercase italic mb-8">
                Order Confirmed!
              </h2>
              <button
                onClick={() => setOrderSuccess(null)}
                className="w-full bg-blue-600 py-5 rounded-2xl font-black uppercase"
              >
                Great
              </button>
            </div>
          </div>
        )}

        <header className="px-6 py-6 flex justify-between items-center sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl z-[500] border-b border-white/5">
          <Link to="/" className="text-2xl font-black italic uppercase">
            HUB<span className="text-blue-500">CASE</span>
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="p-3 bg-zinc-900 rounded-2xl border border-white/10 relative active:scale-90 transition-all"
          >
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 w-5 h-5 rounded-full text-[9px] flex items-center justify-center font-black border-2 border-[#0a0a0a]">
                {cart.length}
              </span>
            )}
          </button>
        </header>

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                products={products}
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                isFilterOpen={isFilterOpen}
                setIsFilterOpen={setIsFilterOpen}
                setSelectedProduct={setSelectedProduct}
                wishlist={wishlist}
                toggleWishlist={(id: any) =>
                  setWishlist((prev) =>
                    prev.includes(id)
                      ? prev.filter((x) => x !== id)
                      : [...prev, id]
                  )
                }
              />
            }
          />
          <Route
            path="/admin"
            element={
              role === 'admin' ? (
                <AdminPanel
                  products={products}
                  setProducts={setProducts}
                  orders={orders}
                  setOrders={setOrders}
                />
              ) : (
                <div className="p-20 text-center opacity-10 font-black uppercase tracking-widest">
                  Access Denied
                </div>
              )
            }
          />
          <Route
            path="/login"
            element={
              <ProfilePage
                userProfile={userProfile}
                setUserProfile={setUserProfile}
                orders={orders}
                wishlist={wishlist}
                products={products}
                setRole={setRole}
                setSelectedProduct={setSelectedProduct} // Добавлено для клика по вишлисту
                allUsers={allUsers} // Передаем базу юзеров
                setAllUsers={setAllUsers} // Передаем функцию обновления базы
              />
            }
          />
        </Routes>

        {/* --- BOTTOM NAVIGATION --- */}
        <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-zinc-900/80 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-[3rem] flex justify-around py-5 z-[500]">
          <Link
            to="/"
            className="text-zinc-500 hover:text-white transition-all active:scale-90"
          >
            <Home size={26} />
          </Link>
          {role === 'admin' && (
            <Link to="/admin" className="text-blue-500 animate-in zoom-in">
              <Settings size={26} />
            </Link>
          )}
          <Link
            to="/login"
            className={`transition-all active:scale-90 ${
              userProfile ? 'text-blue-500' : 'text-zinc-500'
            }`}
          >
            <User size={26} />
          </Link>
        </nav>

        {/* --- PRODUCT DETAILS MODAL --- */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-black/90 z-[1000] flex items-end sm:items-center justify-center backdrop-blur-xl animate-in fade-in duration-300">
            <div
              className="absolute inset-0"
              onClick={() => setSelectedProduct(null)}
            ></div>

            <div className="bg-[#0d0d0d] w-full max-w-md max-h-[92vh] rounded-t-[3.5rem] sm:rounded-[3.5rem] border border-white/10 overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-10 relative no-scrollbar">
              <div className="sticky top-0 right-0 w-full flex justify-end p-6 z-50 pointer-events-none">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="bg-black/40 p-4 rounded-full border border-white/10 text-white backdrop-blur-xl pointer-events-auto active:scale-90 transition-transform shadow-2xl"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="-mt-20">
                <div className="relative aspect-square overflow-x-auto flex snap-x snap-mandatory no-scrollbar bg-zinc-900">
                  {selectedProduct.images &&
                  selectedProduct.images.length > 0 ? (
                    selectedProduct.images.map((img: string, idx: number) => (
                      <img
                        key={idx}
                        src={img}
                        className="w-full h-full object-cover snap-center shrink-0"
                        alt=""
                      />
                    ))
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-700">
                      <ImageIcon size={60} />
                    </div>
                  )}
                </div>

                <div className="p-10 space-y-8 text-left bg-gradient-to-b from-[#0a0a0a] to-black">
                  <div className="flex justify-between items-start leading-none">
                    <div className="space-y-3">
                      <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white leading-none">
                        {selectedProduct.name}
                      </h3>
                      <div className="flex flex-wrap gap-1 text-zinc-500 font-black text-[8px] uppercase tracking-widest">
                        {selectedProduct.categories?.map((cat: string) => (
                          <span
                            key={cat}
                            className="bg-white/5 px-2 py-1 rounded-md"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-3xl font-black text-blue-500 tracking-tighter italic">
                      ${selectedProduct.priceUsd}
                    </p>
                  </div>

                  <p className="text-zinc-500 text-[11px] leading-relaxed border-l-2 border-blue-600 pl-4 bg-blue-600/5 py-3 rounded-r-xl italic">
                    {selectedProduct.description ||
                      'Premium CaseHub accessory.'}
                  </p>

                  <button
                    onClick={() => {
                      const existing = cart.find(
                        (item: any) => item.id === selectedProduct.id
                      );
                      if (existing) {
                        setCart(
                          cart.map((item: any) =>
                            item.id === selectedProduct.id
                              ? { ...item, quantity: item.quantity + 1 }
                              : item
                          )
                        );
                      } else {
                        setCart([...cart, { ...selectedProduct, quantity: 1 }]);
                      }
                      setSelectedProduct(null);
                    }}
                    className="w-full bg-blue-600 py-7 mb-4 rounded-[2.5rem] font-black text-xl uppercase italic text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)] active:scale-95 transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {isCartOpen && (
          <CartModal
            cart={cart}
            setCart={setCart}
            userProfile={userProfile}
            onClose={() => setIsCartOpen(false)}
            onOrder={onOrder}
          />
        )}
      </div>
    </Router>
  );
}
