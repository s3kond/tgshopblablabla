import React from 'react';
import { ChevronDown, Heart, AlertCircle } from 'lucide-react';
import { ALL_MODELS, STATUS_OPTIONS } from '../constants';

export const HomePage = ({
  products,
  activeCategory,
  setActiveCategory,
  isFilterOpen,
  setIsFilterOpen,
  setSelectedProduct,
  wishlist,
  toggleWishlist,
}: any) => {
  return (
    <div className="p-4 animate-in fade-in">
      <div className="relative mb-6">
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="w-full bg-zinc-900 p-5 rounded-3xl border border-white/10 flex justify-between items-center shadow-xl"
        >
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
            Device: <span className="text-blue-500 ml-2">{activeCategory}</span>
          </span>
          <ChevronDown size={18} className={isFilterOpen ? 'rotate-180' : ''} />
        </button>
        {isFilterOpen && (
          <div className="absolute top-[110%] left-0 w-full bg-[#0d0d0d] rounded-[2rem] border border-white/10 shadow-2xl z-[100] max-h-60 overflow-y-auto">
            <button
              onClick={() => {
                setActiveCategory('All');
                setIsFilterOpen(false);
              }}
              className="w-full p-5 text-left text-[10px] font-black uppercase border-b border-white/5"
            >
              All Models
            </button>
            {ALL_MODELS.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setIsFilterOpen(false);
                }}
                className="w-full p-5 text-left text-[10px] font-black uppercase border-b border-white/5 text-zinc-500"
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <main className="grid grid-cols-2 gap-4">
        {products
          .filter(
            (p: any) =>
              p.stock > 0 &&
              (activeCategory === 'All' ||
                p.categories?.includes(activeCategory))
          )
          .map((p: any) => (
            <div key={p.id} className="relative active:scale-95 transition-all">
              <div
                onClick={() => setSelectedProduct(p)}
                className="aspect-[4/5] rounded-[2rem] bg-zinc-900 overflow-hidden border border-white/10 shadow-lg"
              >
                <img
                  src={p.images[0]}
                  className="h-full w-full object-cover"
                  alt=""
                />
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  {p.status !== 'none' && (
                    <div
                      className={`${
                        STATUS_OPTIONS.find((s) => s.id === p.status)?.color
                      } px-2 py-1 rounded-lg text-[7px] font-black uppercase text-white`}
                    >
                      {p.status}
                    </div>
                  )}
                </div>
                <div className="absolute bottom-3 right-3 bg-black/60 px-3 py-1.5 rounded-xl border border-white/10 text-[10px] font-black italic shadow-lg">
                  ${p.priceUsd}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(p.id);
                }}
                className={`absolute top-4 right-4 p-2.5 rounded-full border border-white/10 ${
                  wishlist.includes(p.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-black/20 text-white/40'
                }`}
              >
                <Heart
                  size={14}
                  fill={wishlist.includes(p.id) ? 'currentColor' : 'none'}
                />
              </button>
              <div className="mt-3 text-center">
                <p className="text-[9px] font-black text-zinc-500 uppercase truncate px-2 tracking-tighter">
                  {p.name}
                </p>
              </div>
            </div>
          ))}
      </main>
    </div>
  );
};
