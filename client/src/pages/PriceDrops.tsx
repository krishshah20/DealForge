import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, TrendingDown, ArrowDown, Filter, X, RotateCcw, Check, Sparkles, Tag } from 'lucide-react';
import PremiumLoader from '../components/PremiumLoader';

const PriceDrops = () => {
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
  const [minDropPercent, setMinDropPercent] = useState('10');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchDrops = async (pageToFetch = 1, isLoadMore = false) => {
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('page', pageToFetch.toString());
      params.append('limit', '24');
      params.append('showAll', 'true'); // Fetch across full DB

      if (minDropPercent) {
        params.append('dropPercentageMin', minDropPercent);
      }
      params.append('sortBy', 'dropPercentage_desc');

      if (selectedCategories.length > 0) params.append('category', selectedCategories.join(','));
      if (selectedBrands.length > 0) params.append('brand', selectedBrands.join(','));
      if (gender) params.append('gender', gender);
      if (priceMax && priceMax !== '0') params.append('priceMax', priceMax);
      if (priceMin && priceMin !== '0') params.append('priceMin', priceMin);

      const apiUrl = `${import.meta.env.VITE_API_URL}/api/products?${params.toString()}`;
      const { data } = await axios.get(apiUrl);

      let items = data.products || [];

      // Fallback: If no strict dropPercentage items found, query by overall discount percent so user has data
      if (items.length === 0 && (!selectedBrands.length && !selectedCategories.length)) {
        const fallbackParams = new URLSearchParams(params);
        fallbackParams.delete('dropPercentageMin');
        fallbackParams.append('minDiscount', '30');
        fallbackParams.append('sortBy', 'discount_desc');
        const fallbackRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/products?${fallbackParams.toString()}`);
        items = fallbackRes.data.products || [];
        setTotalProducts(fallbackRes.data.total || 0);
      } else {
        setTotalProducts(data.total || 0);
      }

      if (isLoadMore) {
        setProducts(prev => [...prev, ...items]);
      } else {
        setProducts(items);
      }
    } catch (error) {
      console.error('Error fetching price drops:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    setPage(1);
    fetchDrops(1, false);
  }, [selectedCategories, selectedBrands, gender, priceMax, priceMin, minDropPercent]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchDrops(nextPage, true);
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
    setMinDropPercent('10');
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-white via-rose-50/50 to-pink-50/40 border border-rose-200/80 text-slate-900 p-8 rounded-3xl shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-5 relative z-10">
          <div className="bg-gradient-to-br from-rose-500 to-pink-600 p-4 rounded-2xl text-white shadow-md shadow-rose-500/20 shrink-0">
            <ArrowDown size={32} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-heading uppercase">Price Drops</h1>
              <span className="bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono-val shadow-xs flex items-center gap-1">
                <Sparkles size={11} className="text-rose-500" /> LIVE INTEL
              </span>
            </div>
            <p className="text-slate-600 font-medium text-sm mt-1">Real-time monitoring of genuine price crashes across top fashion brands.</p>
          </div>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden flex items-center justify-center gap-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white px-6 py-3.5 rounded-2xl font-black text-xs shadow-md font-mono-val cursor-pointer"
        >
          <Filter size={18} /> OPEN FILTERS
        </button>
      </div>

      {/* Main Container with Sidebar */}
      <div className="flex flex-col md:flex-row gap-8 items-start w-full">

        {/* Sidebar Filters */}
        <aside
          className={`${isSidebarOpen
            ? 'fixed inset-0 z-[60] bg-white p-6 overflow-y-auto'
            : 'hidden md:block md:w-[300px] md:min-w-[300px] shrink-0 md:sticky md:top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 custom-scrollbar glass-panel p-6 rounded-3xl border border-slate-200/80 shadow-sm'
            }`}
        >
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
            <h3 className="font-black text-slate-900 flex items-center gap-2 tracking-widest uppercase text-xs font-heading">
              <Filter size={16} className="text-rose-500" /> Drop Filters
            </h3>
            {isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-700">
                <X size={18} />
              </button>
            )}
          </div>

          <div className="space-y-6">
            {/* Min Drop % Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-rose-600 uppercase tracking-widest block font-heading">Min Drop %</label>
              <div className="grid grid-cols-4 gap-1.5 font-mono-val">
                {['5', '10', '20', '30'].map(d => (
                  <button
                    key={d}
                    onClick={() => setMinDropPercent(minDropPercent === d ? '' : d)}
                    className={`py-2 rounded-xl text-xs font-black border transition-all cursor-pointer ${minDropPercent === d
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 border-rose-500 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                  >
                    {d}%+
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block font-heading">Max Price: ₹{priceMax || '∞'}</label>
              <input
                type="range"
                min="0"
                max="10000"
                step="250"
                className="w-full accent-rose-600 cursor-pointer"
                value={priceMax || '10000'}
                onChange={(e) => setPriceMax(e.target.value === '10000' ? '' : e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2 mt-2 font-mono-val">
                <input
                  type="number"
                  placeholder="Min ₹"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-slate-400"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Max ₹"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500 placeholder-slate-400"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                />
              </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block font-heading">Gender</label>
              <select
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold cursor-pointer text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">All Genders</option>
                {['Men', 'Women', 'Unisex', 'Boys', 'Girls'].map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            {/* Brands */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block font-heading">Brands ({selectedBrands.length})</label>
              <div className="max-h-48 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
                {brandsList.map(b => (
                  <button
                    key={b}
                    onClick={() => toggleBrand(b)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${selectedBrands.includes(b) ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-xs' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-100'}`}
                  >
                    <span>{b}</span>
                    {selectedBrands.includes(b) && <Check size={12} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block font-heading">Categories ({selectedCategories.length})</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                {categoriesList.map(c => (
                  <button
                    key={c}
                    onClick={() => toggleCategory(c)}
                    className={`px-2 py-2 rounded-xl text-[10px] font-bold text-center border transition-all cursor-pointer ${selectedCategories.includes(c) ? 'bg-rose-600 border-rose-500 text-white shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={clearFilters}
              className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black rounded-2xl text-xs tracking-widest transition-all flex items-center justify-center gap-2 shadow-xs font-mono-val cursor-pointer border border-slate-200"
            >
              <RotateCcw size={14} /> RESET FILTERS
            </button>
          </div>
        </aside>

        {/* Results Content Grid */}
        <main className="flex-1 min-w-0 w-full">
          {loading ? (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
              <PremiumLoader message="Scanning live price drops..." />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-32 glass-panel rounded-3xl border-2 border-dashed border-slate-200">
                    <ArrowDown size={48} className="text-slate-400 mb-4" />
                    <p className="text-slate-600 font-black uppercase text-xs tracking-widest font-mono-val">No matching price drops found.</p>
                    <button onClick={clearFilters} className="mt-4 text-rose-600 font-bold text-sm underline cursor-pointer">Reset active filters</button>
                  </div>
                ) : (
                  products.map((product: any) => (
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={product._id}
                      className="glass-panel glass-panel-hover rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col cursor-pointer h-full group bg-white shadow-xs"
                    >
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100 shrink-0">
                        <img
                          src={product.image || 'https://via.placeholder.com/300x400'}
                          alt={product.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-[10px] font-black font-mono-val px-3 py-1.5 rounded-xl shadow-md flex items-center gap-1">
                          <TrendingDown size={14} />
                          {product.dropPercentage > 0 ? `${product.dropPercentage}% DROP` : `${product.discountPercent}% OFF`}
                        </div>
                      </div>

                      <div className="p-5 flex flex-col flex-1 min-h-0">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[11px] text-rose-600 font-black uppercase tracking-widest font-heading">{product.brand}</p>
                          <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-mono-val border border-slate-200/60">{product.category}</span>
                        </div>

                        <h3 className="text-xs font-bold text-slate-900 line-clamp-2 min-h-[2.25rem] mb-3 group-hover:text-rose-600 transition-colors leading-snug font-sans">
                          {product.name}
                        </h3>

                        <div className="mt-auto pt-2">
                          <div className="flex flex-col mb-3 font-mono-val">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-black text-slate-900 tracking-tight">₹{product.currentPrice?.toLocaleString()}</span>
                              {product.lastPrice && product.lastPrice > product.currentPrice && (
                                <span className="text-[10px] text-slate-400 font-bold line-through">₹{product.lastPrice?.toLocaleString()}</span>
                              )}
                            </div>
                            {product.mrp > product.currentPrice && (
                              <p className="text-[9px] text-emerald-600 mt-1 uppercase font-extrabold flex items-center gap-1">
                                <Tag size={10} /> SAVE ₹{(product.mrp - product.currentPrice).toLocaleString()} ({product.discountPercent}% OFF)
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 group-hover:bg-gradient-to-r group-hover:from-rose-600 group-hover:to-pink-600 text-white text-[11px] font-black rounded-2xl uppercase transition-all duration-300 shadow-sm font-mono-val">
                            Secure Drop <ExternalLink size={14} />
                          </div>
                        </div>
                      </div>
                    </a>
                  ))
                )}
              </div>

              {/* Load More Button */}
              {products.length > 0 && products.length < totalProducts && (
                <div className="flex justify-center pt-6 pb-12">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white px-10 py-4 rounded-2xl font-black text-xs tracking-widest font-mono-val shadow-md transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {loadingMore ? 'LOADING...' : 'LOAD MORE DROPS'}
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

export default PriceDrops;
