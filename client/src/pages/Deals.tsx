import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Flame, Award, Filter, X, RotateCcw, Check, Sparkles, Tag } from 'lucide-react';
import PremiumLoader from '../components/PremiumLoader';

const Deals = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [gender, setGender] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [minDiscount, setMinDiscount] = useState('30');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchDeals = async (pageToFetch = 1, isLoadMore = false) => {
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('page', pageToFetch.toString());
      params.append('limit', '24');
      params.append('showAll', 'true');
      params.append('sortBy', 'dealScore_desc');

      if (minDiscount) params.append('minDiscount', minDiscount);
      if (selectedCategories.length > 0) params.append('category', selectedCategories.join(','));
      if (selectedBrands.length > 0) params.append('brand', selectedBrands.join(','));
      if (gender && gender !== '') params.append('gender', gender);
      if (priceMax && priceMax !== '0' && priceMax !== '') params.append('priceMax', priceMax);
      if (priceMin && priceMin !== '0' && priceMin !== '') params.append('priceMin', priceMin);

      const apiUrl = `${import.meta.env.VITE_API_URL}/api/products?${params.toString()}`;
      const { data } = await axios.get(apiUrl);

      const newItems = data.products || [];
      if (isLoadMore) {
        setProducts(prev => [...prev, ...newItems]);
      } else {
        setProducts(newItems);
      }

      setTotalProducts(data.total || 0);
    } catch (error) {
      console.error('Error fetching deals:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchDeals(1, false);
  }, [selectedCategories, selectedBrands, gender, priceMax, priceMin, minDiscount]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchDeals(nextPage, true);
  };

  const brandsList = [
    'H&M', "Levi's", 'Rare Rabbit', 'U.S. Polo Assn.', 'Van Heusen', 
    'Tommy Hilfiger', 'Calvin Klein', 'Allen Solly', 'Arrow', 'Louis Philippe', 
    'Jack & Jones', 'Wrogn', 'Roadster', 'HRX by Hrithik Roshan', 'Puma', 
    'Adidas', 'Nike', 'Flying Machine', 'Pepe Jeans', 'Celio'
  ];

  const categoriesList = [
    'Shirts', 'Polo T-Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Cargo Trousers', 
    'Joggers & Track Pants', 'Shorts', 'Jackets', 'Hoodies', 'Sweatshirts', 'Sweaters', 
    'Shoes', 'Sneakers', 'Sports Shoes', 'Formal Shoes', 'Sandals & Sliders', 'Boots', 
    'Watches', 'Smart Watches', 'Fragrance', 'Sunglasses', 'Belts', 'Wallets', 
    'Backpacks', 'Handbags', 'Kurtas', 'Activewear', 'Other'
  ];

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setGender('');
    setPriceMax('');
    setPriceMin('');
    setMinDiscount('30');
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-amber-950 to-slate-950 border border-amber-500/20 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-5 relative z-10">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-4 rounded-2xl text-white shadow-xl shadow-amber-500/30 glow-amber shrink-0 border border-amber-400/40">
            <Flame size={32} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white font-heading uppercase">Hot Deals</h1>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono-val glow-amber flex items-center gap-1">
                <Sparkles size={11} className="text-amber-400" /> HIGH SCORE INTEL
              </span>
            </div>
            <p className="text-slate-300 font-medium text-sm mt-1">Showing {products.length} of {totalProducts} algorithmically scored fashion deals.</p>
          </div>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3.5 rounded-2xl font-black text-xs shadow-lg font-mono-val border border-amber-400/30 cursor-pointer"
        >
          <Filter size={18} /> OPEN FILTERS
        </button>
      </div>

      {/* Main Container with Sidebar */}
      <div className="flex flex-col md:flex-row gap-8 items-start w-full">
        
        {/* Sidebar Filters */}
        <aside 
          className={`${
            isSidebarOpen 
              ? 'fixed inset-0 z-[60] bg-slate-900 p-6 overflow-y-auto' 
              : 'hidden md:block md:w-[300px] md:min-w-[300px] shrink-0 md:sticky md:top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 custom-scrollbar glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl'
          }`}
        >
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-800">
             <h3 className="font-black text-white flex items-center gap-2 tracking-widest uppercase text-xs font-heading">
               <Filter size={16} className="text-amber-400"/> Deal Filters
             </h3>
             {isSidebarOpen && (
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-800 rounded-full text-slate-300">
                    <X size={18}/>
                </button>
             )}
          </div>

          <div className="space-y-6">
            {/* Min Discount Selector */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-amber-400 uppercase tracking-widest block font-heading">Min Discount %</label>
                <div className="grid grid-cols-4 gap-1.5 font-mono-val">
                    {['30', '40', '50', '70'].map(d => (
                        <button
                            key={d}
                            onClick={() => setMinDiscount(minDiscount === d ? '' : d)}
                            className={`py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${
                                minDiscount === d 
                                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-400 text-white shadow-md glow-amber' 
                                    : 'bg-slate-800/80 border-slate-700/60 text-slate-300 hover:bg-slate-700/60'
                            }`}
                        >
                            {d}%+
                        </button>
                    ))}
                </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-heading">Budget Range (₹)</label>
                <div className="grid grid-cols-2 gap-2 font-mono-val">
                    <input 
                        type="number" 
                        placeholder="Min ₹" 
                        className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700/60 rounded-xl text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-slate-500"
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="Max ₹" 
                        className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700/60 rounded-xl text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-slate-500"
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                    />
                </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-heading">Gender</label>
                <select 
                    className="w-full px-3 py-2.5 bg-slate-800/80 border border-slate-700/60 rounded-xl text-xs font-bold cursor-pointer text-white focus:outline-none focus:ring-2 focus:ring-amber-500" 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="">All Genders</option>
                    {['Men', 'Women', 'Unisex', 'Boys', 'Girls'].map(g => <option key={g} value={g} className="bg-slate-900">{g}</option>)}
                </select>
            </div>

            {/* Brands */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-heading">Brands ({selectedBrands.length})</label>
              <div className="max-h-48 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
                 {brandsList.map(b => (
                    <button 
                        key={b} 
                        onClick={() => toggleBrand(b)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${selectedBrands.includes(b) ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xs' : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'}`}
                    >
                        <span>{b}</span>
                        {selectedBrands.includes(b) && <Check size={12}/>}
                    </button>
                 ))}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-heading">Categories ({selectedCategories.length})</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                 {categoriesList.map(c => (
                    <button 
                        key={c} 
                        onClick={() => toggleCategory(c)}
                        className={`px-2 py-2 rounded-xl text-[10px] font-bold text-center border transition-all cursor-pointer ${selectedCategories.includes(c) ? 'bg-amber-500 border-amber-400 text-white' : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:border-slate-600'}`}
                    >
                        {c}
                    </button>
                 ))}
              </div>
            </div>

            {/* Reset */}
            <button 
               onClick={clearFilters}
               className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl text-xs tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg font-mono-val cursor-pointer border border-slate-700"
            >
              <RotateCcw size={14} /> RESET FILTERS
            </button>
          </div>
        </aside>

        {/* Results Content Grid */}
        <main className="flex-1 min-w-0 w-full">
          {loading ? (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
              <PremiumLoader message="Calculating deal scores & algorithm rankings..." />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-32 glass-panel rounded-3xl border-2 border-dashed border-slate-800">
                      <Flame size={48} className="text-slate-600 mb-4" />
                      <p className="text-slate-400 font-black uppercase text-xs tracking-widest font-mono-val">No hot deals match your current filters.</p>
                      <button onClick={clearFilters} className="mt-4 text-amber-400 font-bold text-sm underline cursor-pointer">Reset active filters</button>
                  </div>
                ) : (
                  products.map((product: any) => (
                    <a 
                      href={product.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      key={product._id} 
                      className="glass-panel glass-panel-hover rounded-3xl border border-slate-800 overflow-hidden flex flex-col cursor-pointer h-full group"
                    >
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-950 shrink-0">
                        <img 
                          src={product.image || 'https://via.placeholder.com/300x400'} 
                          alt={product.name} 
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-1">
                          <div className="bg-slate-900/90 backdrop-blur-md text-amber-300 text-[10px] font-black font-mono-val px-3 py-1 rounded-full uppercase tracking-tight shadow-md flex items-center gap-1 border border-amber-500/40 glow-amber">
                            <Award size={12} className="text-amber-400" /> {product.dealScore} SCORE
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-[10px] font-black font-mono-val px-3 py-1.5 rounded-xl shadow-md glow-rose border border-rose-400/30">
                          {product.discountPercent}% OFF
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-1 min-h-0">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[11px] text-amber-400 font-black uppercase tracking-widest font-heading">{product.brand}</p>
                          <span className="text-[9px] font-bold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-md font-mono-val border border-slate-700/50">{product.category}</span>
                        </div>

                        <h3 className="text-xs font-bold text-white line-clamp-2 min-h-[2.25rem] mb-3 group-hover:text-amber-400 transition-colors leading-snug font-sans">
                          {product.name}
                        </h3>

                        <div className="mt-auto pt-2">
                          <div className="flex items-center gap-2 mb-1 font-mono-val">
                            <span className="text-xl font-black text-white tracking-tight">₹{product.currentPrice?.toLocaleString()}</span>
                            {product.mrp > product.currentPrice && (
                              <span className="text-[10px] text-slate-500 font-bold line-through">₹{product.mrp?.toLocaleString()}</span>
                            )}
                          </div>
                          
                          {product.mrp > product.currentPrice && (
                            <p className="text-[9px] text-emerald-400 mb-3 font-extrabold font-mono-val flex items-center gap-1">
                              <Tag size={10} /> SAVE ₹{(product.mrp - product.currentPrice).toLocaleString()}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-center gap-2 w-full py-3 bg-slate-800 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-600 text-white text-[11px] font-black rounded-2xl uppercase transition-all duration-300 shadow-md font-mono-val border border-slate-700 group-hover:border-amber-400/40">
                            Buy on Store <ExternalLink size={14} />
                          </div>
                        </div>
                      </div>
                    </a>
                  ))
                )}
              </div>

              {/* Load More */}
              {products.length > 0 && products.length < totalProducts && (
                <div className="flex justify-center pt-6 pb-12">
                  <button 
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white px-10 py-4 rounded-2xl font-black text-xs tracking-widest font-mono-val shadow-xl glow-amber transition-all disabled:opacity-50 cursor-pointer border border-amber-400/30"
                  >
                    {loadingMore ? 'LOADING...' : 'LOAD MORE DEALS'}
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Deals;

