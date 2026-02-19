import React, { useState, useRef } from 'react';
import {
  Trash2,
  Edit3,
  Plus,
  Link as LinkIcon,
  X,
  Check,
  Upload,
  Package,
  Phone,
  Mail,
  MapPin,
  User,
  ShoppingCart,
  Image as ImageIcon,
} from 'lucide-react';
import { ALL_MODELS, STATUS_OPTIONS, ORDER_STATUSES } from '../constants';

export const AdminPanel = ({
  products,
  setProducts,
  orders,
  setOrders,
}: any) => {
  const [activeTab, setActiveTab] = useState('inventory');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    id: null as any,
    name: '',
    description: '',
    price: '',
    stock: '10',
    images: [] as string[],
    chinaUrl: '',
    categories: [] as string[],
    status: 'none',
  });

  // Логика загрузки фото
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, reader.result as string],
          }));
        };
        reader.readAsDataURL(file);
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const toggleCategory = (model: string) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(model)
        ? prev.categories.filter((c) => c !== model)
        : [...prev.categories, model],
    }));
  };

  const handleSave = () => {
    if (!form.name || !form.price) return alert('Fill name and price!');
    const productData = {
      ...form,
      id: form.id || Date.now(),
      priceUsd: Number(form.price),
      stock: Number(form.stock),
      images: form.images.length
        ? form.images
        : ['https://via.placeholder.com/400'],
    };

    if (form.id) {
      setProducts(
        products.map((p: any) => (p.id === form.id ? productData : p))
      );
    } else {
      setProducts([productData, ...products]);
    }

    setForm({
      id: null,
      name: '',
      description: '',
      price: '',
      stock: '10',
      images: [],
      chinaUrl: '',
      categories: [],
      status: 'none',
    });
  };

  return (
    <div className="p-6 pb-40 space-y-8 animate-in fade-in">
      {/* TABS */}
      <div className="flex bg-zinc-900/50 p-1.5 rounded-[2rem] border border-white/5">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex-grow py-4 rounded-[1.5rem] text-[9px] font-black uppercase tracking-widest transition-all ${
            activeTab === 'inventory'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'text-zinc-500'
          }`}
        >
          Stock Manager
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-grow py-4 rounded-[1.5rem] text-[9px] font-black uppercase tracking-widest transition-all ${
            activeTab === 'orders'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'text-zinc-500'
          }`}
        >
          Orders ({orders.length})
        </button>
      </div>

      {activeTab === 'inventory' ? (
        <div className="space-y-8">
          {/* PRODUCT FORM */}
          <div className="bg-zinc-900/40 p-8 rounded-[3rem] border border-white/10 space-y-5 backdrop-blur-2xl">
            <h3 className="text-sm font-black uppercase italic text-blue-500 tracking-widest">
              {form.id ? 'Edit Product' : 'Add New Product'}
            </h3>

            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Product Name"
              className="w-full bg-black/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none focus:border-blue-500/50 transition-all"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="Price $"
                className="bg-black/50 p-5 rounded-2xl border border-white/5 text-xs font-bold text-blue-500 outline-none"
              />
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                placeholder="Stock"
                className="bg-black/50 p-5 rounded-2xl border border-white/5 text-xs font-bold outline-none"
              />
            </div>

            {/* PHOTOS */}
            <div className="space-y-3">
              <p className="text-[8px] font-black text-zinc-600 uppercase ml-2 tracking-widest">
                Product Photos
              </p>
              <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="shrink-0 w-20 h-20 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 text-zinc-500 hover:text-blue-500 transition-all"
                >
                  <Upload size={20} />
                  <span className="text-[7px] font-black uppercase">
                    Upload
                  </span>
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  hidden
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                />

                {form.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative shrink-0 w-20 h-20 rounded-2xl border border-white/10 overflow-hidden group"
                  >
                    <img src={img} className="w-full h-full object-cover" />
                    <button
                      onClick={() =>
                        setForm({
                          ...form,
                          images: form.images.filter((_, i) => i !== idx),
                        })
                      }
                      className="absolute top-1 right-1 bg-red-600 p-1.5 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* STATUS BADGES */}
            <div className="space-y-2">
              <p className="text-[8px] font-black text-zinc-600 uppercase ml-2 tracking-widest">
                Badge Status
              </p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setForm({ ...form, status: s.id })}
                    className={`px-4 py-2 rounded-xl text-[8px] font-black uppercase border transition-all ${
                      form.status === s.id
                        ? `${s.color} border-white text-white`
                        : 'bg-zinc-800 border-transparent text-zinc-500'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* MODELS */}
            <div className="space-y-2">
              <p className="text-[8px] font-black text-zinc-600 uppercase ml-2 tracking-widest">
                Compatible Models
              </p>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 bg-black/20 rounded-2xl border border-white/5 no-scrollbar">
                {ALL_MODELS.map((model) => (
                  <button
                    key={model}
                    onClick={() => toggleCategory(model)}
                    className={`flex items-center justify-between p-3 rounded-xl text-[8px] font-black uppercase transition-all border ${
                      form.categories.includes(model)
                        ? 'bg-blue-600/20 border-blue-500 text-blue-500'
                        : 'bg-zinc-900/50 border-white/5 text-zinc-600'
                    }`}
                  >
                    {model}
                    {form.categories.includes(model) && <Check size={12} />}
                  </button>
                ))}
              </div>
            </div>

            <input
              value={form.chinaUrl}
              onChange={(e) => setForm({ ...form, chinaUrl: e.target.value })}
              placeholder="Supplier URL (1688/Taobao)"
              className="w-full bg-black/50 p-5 rounded-2xl border border-white/5 text-[10px] font-bold outline-none"
            />

            <button
              onClick={handleSave}
              className="w-full bg-blue-600 py-6 rounded-[2.5rem] font-black uppercase italic text-white shadow-xl active:scale-95 transition-all"
            >
              {form.id ? 'Update Product' : 'Post to Store'}
            </button>
          </div>

          {/* PRODUCT LIST */}
          <div className="space-y-4">
            {products.map((p: any) => (
              <div
                key={p.id}
                className="bg-zinc-900/30 p-5 rounded-[2.5rem] border border-white/5 flex items-center gap-5"
              >
                <img
                  src={p.images[0]}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-grow min-w-0">
                  <h4 className="text-[10px] font-black uppercase truncate text-white">
                    {p.name}
                  </h4>
                  <p className="text-[7px] text-zinc-500 uppercase truncate mt-1">
                    {p.categories?.join(', ')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setForm({
                        ...p,
                        price: String(p.priceUsd),
                        stock: String(p.stock),
                      });
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="p-3 bg-blue-600/10 text-blue-500 rounded-xl"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() =>
                      confirm('Delete?') &&
                      setProducts(products.filter((x: any) => x.id !== p.id))
                    }
                    className="p-3 bg-red-600/10 text-red-600 rounded-xl"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ORDERS TAB (Detailed) */
        <div className="space-y-6">
          {orders.length ? (
            orders.map((o: any) => (
              <div
                key={o.id}
                className="bg-zinc-900/40 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl"
              >
                <div className="bg-white/5 p-6 flex justify-between items-center border-b border-white/5">
                  <div>
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-tighter">
                      ORDER: {o.id}
                    </p>
                    <p className="text-[8px] font-bold text-zinc-500 uppercase">
                      {o.date}
                    </p>
                  </div>
                  <p className="text-lg font-black text-white italic">
                    ${o.total}
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  {/* Customer Data */}
                  <div className="grid grid-cols-2 gap-4 text-[9px] font-black uppercase tracking-widest">
                    <div className="flex items-center gap-2 text-zinc-400">
                      <User size={12} /> {o.customerName}
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Phone size={12} /> {o.customerPhone}
                    </div>
                    <div className="col-span-2 flex items-center gap-2 text-zinc-400">
                      <Mail size={12} /> {o.customerEmail}
                    </div>
                    <div className="col-span-2 flex items-start gap-2 text-zinc-400 bg-black/30 p-3 rounded-xl border border-white/5">
                      <MapPin size={12} className="shrink-0" />
                      <span className="leading-relaxed">
                        {o.customerAddress}
                      </span>
                    </div>
                  </div>

                  {/* Items in order */}
                  <div className="space-y-2 border-t border-white/5 pt-4">
                    {o.items.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 text-[9px] font-bold uppercase"
                      >
                        <span className="w-5 h-5 bg-blue-600 text-white rounded flex items-center justify-center text-[8px] font-black">
                          {item.quantity}x
                        </span>
                        <span className="flex-grow truncate text-zinc-300">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Status & Delete */}
                  <div className="flex gap-2 pt-2">
                    <select
                      value={o.status}
                      onChange={(e) =>
                        setOrders(
                          orders.map((ord: any) =>
                            ord.id === o.id
                              ? { ...ord, status: e.target.value }
                              : ord
                          )
                        )
                      }
                      className="flex-grow bg-zinc-800 text-[9px] font-black uppercase p-4 rounded-2xl border border-white/10 outline-none"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() =>
                        confirm('Delete order?') &&
                        setOrders(orders.filter((x: any) => x.id !== o.id))
                      }
                      className="bg-red-600/10 text-red-600 p-4 rounded-2xl border border-red-600/20"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center py-20 opacity-20 text-[10px] font-black uppercase tracking-widest">
              No orders found
            </p>
          )}
        </div>
      )}
    </div>
  );
};
