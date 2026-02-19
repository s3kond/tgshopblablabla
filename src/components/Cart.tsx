import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  CreditCard,
  User,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

export const CartModal = ({
  cart,
  setCart,
  userProfile,
  onClose,
  onOrder,
}: any) => {
  const total = cart.reduce(
    (sum: number, item: any) => sum + item.priceUsd * item.quantity,
    0
  );

  // Инициализируем данные из профиля, если он есть
  const [customer, setCustomer] = useState({
    name: userProfile?.username || '',
    phone: userProfile?.phone || '',
    email: userProfile?.email || '',
    address: userProfile?.address || '',
  });

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customer.name ||
      !customer.phone ||
      !customer.address ||
      !customer.email
    ) {
      return alert('Please fill ALL fields for delivery!');
    }

    const orderData = {
      id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleString('en-US'),
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      customerAddress: customer.address,
      items: cart,
      total: total,
      status: 'processing',
    };

    onOrder(orderData);
  };

  return (
    <div className="fixed inset-0 z-[1100] bg-black/90 backdrop-blur-2xl flex items-end justify-center p-4">
      <div className="bg-[#0d0d0d] w-full max-w-md h-[90vh] rounded-[3rem] border border-white/10 flex flex-col overflow-hidden shadow-2xl">
        <div className="p-8 flex justify-between items-center border-b border-white/5">
          <h2 className="text-xl font-black italic uppercase tracking-tighter">
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="bg-zinc-900 p-3 rounded-full border border-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-6 no-scrollbar">
          {/* Item List */}
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="flex gap-5 items-center bg-zinc-900/40 p-4 rounded-3xl border border-white/5"
            >
              <img
                src={item.images[0]}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div className="flex-grow">
                <p className="text-[10px] font-black uppercase italic truncate w-32">
                  {item.name}
                </p>
                <p className="text-blue-500 font-black text-xs">
                  ${item.priceUsd}
                </p>
              </div>
              <div className="flex items-center gap-3 bg-black/50 p-2 rounded-xl border border-white/5">
                <button
                  onClick={() =>
                    setCart(
                      cart.map((i: any) =>
                        i.id === item.id
                          ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                          : i
                      )
                    )
                  }
                  className="w-6 h-6 flex items-center justify-center font-black"
                >
                  -
                </button>
                <span className="text-[10px] font-black">{item.quantity}</span>
                <button
                  onClick={() =>
                    setCart(
                      cart.map((i: any) =>
                        i.id === item.id
                          ? { ...i, quantity: i.quantity + 1 }
                          : i
                      )
                    )
                  }
                  className="w-6 h-6 flex items-center justify-center font-black"
                >
                  +
                </button>
              </div>
              <button
                onClick={() =>
                  setCart(cart.filter((i: any) => i.id !== item.id))
                }
                className="text-red-500/50 hover:text-red-500"
              >
                <X size={18} />
              </button>
            </div>
          ))}

          {/* Checkout Form */}
          <form
            id="checkout-form"
            onSubmit={handleCheckout}
            className="pt-6 space-y-4"
          >
            <h3 className="text-[10px] font-black uppercase tracking-widest text-blue-500 ml-2">
              Delivery Information
            </h3>
            <input
              required
              placeholder="Full Name"
              value={customer.name}
              onChange={(e) =>
                setCustomer({ ...customer, name: e.target.value })
              }
              className="w-full bg-zinc-900/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none"
            />
            <input
              required
              type="tel"
              placeholder="Phone Number"
              value={customer.phone}
              onChange={(e) =>
                setCustomer({ ...customer, phone: e.target.value })
              }
              className="w-full bg-zinc-900/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={customer.email}
              onChange={(e) =>
                setCustomer({ ...customer, email: e.target.value })
              }
              className="w-full bg-zinc-900/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none"
            />
            <textarea
              required
              placeholder="Full Delivery Address"
              value={customer.address}
              onChange={(e) =>
                setCustomer({ ...customer, address: e.target.value })
              }
              className="w-full bg-zinc-900/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none h-24"
            />
          </form>
        </div>

        <div className="p-8 bg-zinc-900/80 border-t border-white/10 space-y-6">
          <div className="flex justify-between items-end">
            <p className="text-[10px] font-black uppercase text-zinc-500">
              Grand Total
            </p>
            <p className="text-3xl font-black text-white italic leading-none">
              ${total}
            </p>
          </div>
          <button
            form="checkout-form"
            type="submit"
            className="w-full bg-blue-600 py-7 rounded-[2.5rem] font-black text-xl uppercase italic shadow-xl shadow-blue-600/30 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <CreditCard size={24} /> Pay & Order
          </button>
        </div>
      </div>
    </div>
  );
};
