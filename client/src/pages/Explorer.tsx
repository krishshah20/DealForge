import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ExternalLink, Award, Filter, X, Check, RotateCcw, Tag, IndianRupee, Layers, Sparkles } from 'lucide-react';
import PremiumLoader from '../components/PremiumLoader';
import { getApiUrl } from '../api/config';

const Explorer = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  
  // Filter States
  const [keyword, setKeyword] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [gender, setGender] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [sortBy, setSortBy] = useState('dealScore_desc');
  const [lowestPriceOnly, setLowestPriceOnly] = useState(false);
  const [newTodayOnly, setNewTodayOnly] = useState(false);
  const [priceMax, setPriceMax] = useState('');
  const [priceMin, setPriceMin] = useState('');
  const [minDiscount, setMinDiscount] = useState('');
  const [minScore, setMinScore] = useState('');
  
  // Mobile sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchProducts = async (pageToFetch = 1, isLoadMore = false) => {
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('page', pageToFetch.toString());
      params.append('limit', '24');

      params.append('showAll', 'true');
      if (keyword && keyword.trim() !== '') params.append('keyword', keyword.trim());
      if (selectedBrands.length > 0) params.append('brand', selectedBrands.join(','));
      if (selectedCategories.length > 0) params.append('category', selectedCategories.join(','));
      if (gender && gender !== '') params.append('gender', gender);
      if (ageGroup && ageGroup !== '') params.append('ageGroup', ageGroup);
      if (sortBy) params.append('sortBy', sortBy);
      if (lowestPriceOnly) params.append('lowestPriceOnly', 'true');
      if (newTodayOnly) params.append('newTodayOnly', 'true');
      if (priceMax && priceMax !== '0' && priceMax !== '') params.append('priceMax', priceMax);
      if (priceMin && priceMin !== '0' && priceMin !== '') params.append('priceMin', priceMin);
      if (minDiscount && minDiscount !== '0' && minDiscount !== '') params.append('minDiscount', minDiscount);
      if (minScore && minScore !== '0' && minScore !== '') params.append('dealScoreMin', minScore);

      const apiUrl = getApiUrl(`/api/products?${params.toString()}`);
      
      const { data } = await axios.get(apiUrl);
      
      const newItems = data.products || [];
      if (isLoadMore) {
        setProducts(prev => [...prev, ...newItems]);
      } else {
        setProducts(newItems);
      }
      
      setTotalProducts(data.total || 0);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchProducts(1, false);
    }, 500);
    return () => clearTimeout(timer);
  }, [keyword, selectedBrands, selectedCategories, gender, ageGroup, sortBy, lowestPriceOnly, newTodayOnly, priceMax, priceMin, minDiscount, minScore]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProducts(nextPage, true);
  };

  const brandsList = ['H&M', "Levi's", 'Rare Rabbit', 'U.S. Polo Assn.', 'Van Heusen', 'Tommy Hilfiger', 'Calvin Klein', 'Allen Solly', 'Arrow', 'Louis Philippe', 'Jack & Jones', 'Wrogn', 'Roadster', 'HRX by Hrithik Roshan', 'Puma', 'Adidas', 'Nike', 'Flying Machine', 'Pepe Jeans', 'Celio'];
  const categoriesList = [
    'Shirts', 'Polo T-Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Cargo Trousers', 'Joggers & Track Pants', 'Shorts', 
    'Jackets', 'Hoodies', 'Sweatshirts', 'Sweaters', 'Shoes', 'Sneakers', 'Sports Shoes', 'Formal Shoes', 
    'Sandals & Sliders', 'Boots', 'Watches', 'Smart Watches', 'Fragrance', 'Sunglasses', 'Belts', 'Wallets', 
    'Backpacks', 'Handbags', 'Bags', 'Kurtas', 'Ethnic Wear', 'Formal Wear', 'Underwear', 'Socks', 'Activewear', 'Other'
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
    setSelectedBrands([]);
    setSelectedCategories([]);
    setGender('');
    setAgeGroup('');
    setLowestPriceOnly(false);
    setNewTodayOnly(false);
    setKeyword('');
    setSortBy('dealScore_desc');
    setPriceMax('');
    setPriceMin('');
    setMinDiscount('');
    setMinScore('');
  };

  return (
    <div className="w-full space-y-6 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-white via-indigo-50/50 to-slate-50 border border-indigo-100 text-slate-900 p-8 rounded-3xl shadow-sm relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 font-heading uppercase">Explorer</h1>
            <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono-val shadow-xs flex items-center gap-1">
              <Sparkles size={11} className="text-amber-500" /> FULL CATALOG INTEL
            </span>
          </div>
          <p className="text-slate-600 font-medium text-sm mt-1">Indexing {totalProducts.toLocaleString()} verified products across premium brand stores.</p>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3.5 rounded-2xl font-black text-xs shadow-md font-mono-val cursor-pointer"
        >
          <Filter size={18} /> OPEN CONTROLS
        </button>
      </div>

      {/* Main Container with Sidebar */}
      <div className="flex flex-col md:flex-row gap-8 items-start w-full">
        
        {/* Sidebar Filters */}
        <aside 
          className={`${
            isSidebarOpen 
              ? 'fixed inset-0 z-[60] bg-white p-6 overflow-y-auto' 
              : 'hidden md:block md:w-[300px] md:min-w-[300px] shrink-0 md:sticky md:top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 custom-scrollbar glass-panel p-6 rounded-3xl border border-slate-200/80 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
             <h3 className="font-black text-slate-900 flex items-center gap-2 tracking-widest uppercase text-xs font-heading">
               <Filter size={16} className="text-indigo-600"/> Precision Controls
             </h3>
             {isSidebarOpen && (
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-700">
                    <X size={18}/>
                </button>
             )}
          </div>

          <div className="space-y-6 pb-6">
            <div className="relative flex items-center">
                <Search className="absolute left-4 text-slate-400 pointer-events-none z-10" size={16} />
                <input 
                  type="text" 
                  placeholder="Keyword Search..." 
                  style={{ paddingLeft: '2.75rem' }}
                  className="w-full pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-bold text-slate-900 transition-all font-mono-val placeholder-slate-400 focus:bg-white"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 gap-2 font-mono-val">
                <button 
                    onClick={() => setLowestPriceOnly(!lowestPriceOnly)}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left cursor-pointer group ${lowestPriceOnly ? 'bg-emerald-50 border-emerald-300 text-emerald-800 shadow-xs font-bold' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                >
                    <IndianRupee size={16} className={lowestPriceOnly ? 'text-emerald-600' : 'text-slate-400 group-hover:scale-110 transition-transform'} />
                    <span className="text-[10px] font-black uppercase tracking-wider">Record Lows Only</span>
                </button>
                <button 
                    onClick={() => setNewTodayOnly(!newTodayOnly)}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left cursor-pointer group ${newTodayOnly ? 'bg-indigo-50 border-indigo-300 text-indigo-800 shadow-xs font-bold' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                >
                    <Tag size={16} className={newTodayOnly ? 'text-indigo-600' : 'text-slate-400 group-hover:scale-110 transition-transform'} />
                    <span className="text-[10px] font-black uppercase tracking-wider">Discovered Today</span>
                </button>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 font-heading"><IndianRupee size={12}/> Budget Bracket</label>
                <div className="grid grid-cols-2 gap-2 font-mono-val">
                    <div className="space-y-1">
                        <span className="text-[9px] font-bold text-slate-500 uppercase">Min ₹</span>
                        <input 
                            type="number" 
                            placeholder="0" 
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 focus:bg-white"
                            value={priceMin}
                            onChange={(e) => setPriceMin(e.target.value)}
                        />
                    </div>
                    <div className="space-y-1">
                        <span className="text-[9px] font-bold text-slate-500 uppercase">Max ₹</span>
                        <input 
                            type="number" 
                            placeholder="Max" 
                            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400 focus:bg-white"
                            value={priceMax}
                            onChange={(e) => setPriceMax(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 font-heading"><Layers size={12}/> Sort Order</label>
              <select 
                  className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer font-mono-val focus:bg-white"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
              >
                  <option value="dealScore_desc">Highest Intel Score</option>
                  <option value="discount_desc">Biggest Price Drop %</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="newest">Latest Discovered</option>
              </select>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-heading">Min Discount %</label>
                <div className="flex flex-wrap gap-1.5 font-mono-val">
                    {[30, 50, 70, 80].map(d => (
                        <button 
                            key={d}
                            onClick={() => setMinDiscount(minDiscount === String(d) ? '' : String(d))}
                            className={`flex-1 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer ${minDiscount === String(d) ? 'bg-gradient-to-r from-rose-600 to-pink-600 border-rose-500 text-white shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                        >
                            {d}%+
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center justify-between font-heading">
                <span>Brands</span>
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[9px] font-mono-val border border-indigo-200">{selectedBrands.length}</span>
              </label>
              <div className="max-h-52 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
                 {brandsList.sort().map(b => (
                    <button 
                        key={b} 
                        onClick={() => toggleBrand(b)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${selectedBrands.includes(b) ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-100'}`}
                    >
                        <span>{b}</span>
                        {selectedBrands.includes(b) && <Check size={12}/>}
                    </button>
                 ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest font-heading">Categories ({selectedCategories.length})</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                 {categoriesList.map(c => (
                    <button 
                        key={c} 
                        onClick={() => toggleCategory(c)}
                        className={`px-2 py-2 rounded-xl text-[10px] font-bold text-center border transition-all cursor-pointer ${selectedCategories.includes(c) ? 'bg-indigo-600 border-indigo-500 text-white shadow-xs' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'}`}
                    >
                        {c}
                    </button>
                 ))}
              </div>
            </div>

            <button 
               onClick={clearFilters}
               className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black rounded-2xl text-xs tracking-widest transition-all flex items-center justify-center gap-2 shadow-xs font-mono-val cursor-pointer border border-slate-200"
            >
              <RotateCcw size={14} /> RESET FILTERS
            </button>
          </div>
        </aside>

        {/* Results Grid */}
        <main className="flex-1 min-w-0 w-full">
          {loading ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <PremiumLoader message="Syncing catalog inventory..." />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-36 glass-panel rounded-3xl border-2 border-dashed border-slate-200">
                      <Search size={44} className="text-slate-400 mb-4" />
                      <p className="text-slate-600 font-black uppercase text-xs tracking-widest font-mono-val">No catalog items matched search criteria.</p>
                      <button onClick={clearFilters} className="mt-4 text-indigo-600 font-bold text-sm underline cursor-pointer">Reset active filters</button>
                  </div>
                ) : (
                  products.map((product: any) => (
                    <a href={product.url} target="_blank" rel="noopener noreferrer" key={product._id} className="glass-panel glass-panel-hover rounded-3xl border border-slate-200/80 overflow-hidden flex flex-col cursor-pointer h-full group bg-white shadow-xs">
                      <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100 shrink-0">
                        <img 
                          src={product.image || 'https://via.placeholder.com/300x400'} 
                          alt={product.name} 
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-1">
                          <div className="bg-white/95 backdrop-blur-md text-indigo-700 text-[10px] font-black font-mono-val px-3 py-1 rounded-full uppercase tracking-tight shadow-xs flex items-center gap-1 border border-indigo-200">
                            <Award size={12} className="text-indigo-600" /> {product.dealScore} SCORE
                          </div>
                        </div>
                        {product.discountPercent > 0 && (
                          <div className="absolute top-3 right-3 bg-gradient-to-r from-rose-600 to-pink-600 text-white text-[10px] font-black font-mono-val px-3 py-1.5 rounded-xl shadow-xs">
                            -{product.discountPercent}%
                          </div>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-1 min-h-0">
                        <div className="flex justify-between items-start mb-2">
                          <p className="text-[11px] text-indigo-600 font-black uppercase tracking-widest font-heading">{product.brand}</p>
                          <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-mono-val border border-slate-200/60">{product.category}</span>
                        </div>
                        
                        <h3 className="text-xs font-bold text-slate-900 line-clamp-2 min-h-[2.25rem] mb-3 group-hover:text-indigo-600 transition-colors leading-snug font-sans">
                          {product.name}
                        </h3>

                        <div className="mt-auto pt-2">
                          <div className="flex items-center gap-2 mb-3 font-mono-val">
                            <span className="text-xl font-black text-slate-900 tracking-tight">₹{product.currentPrice?.toLocaleString()}</span>
                            {product.mrp > product.currentPrice && (
                              <span className="text-[10px] text-slate-400 font-bold line-through">₹{product.mrp?.toLocaleString()}</span>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 text-white text-[11px] font-black rounded-2xl uppercase transition-all duration-300 shadow-sm font-mono-val">
                            Unlock Deal <ExternalLink size={14} />
                          </div>
                        </div>
                      </div>
                    </a>
                  ))
                )}
              </div>

              {products.length > 0 && products.length < totalProducts && (
                <div className="flex justify-center pt-6 pb-12">
                  <button 
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-4 rounded-2xl font-black text-xs tracking-widest font-mono-val shadow-md transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {loadingMore ? 'LOADING...' : 'LOAD MORE CATALOG ITEMS'}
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

export default Explorer;
