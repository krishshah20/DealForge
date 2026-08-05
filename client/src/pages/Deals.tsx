import { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, Flame, Award, Filter, X, RotateCcw, Check } from 'lucide-react';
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
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-orange-600 p-3 rounded-2xl text-white shadow-lg shadow-orange-100 shrink-0">
            <Flame size={32} />
          </div>
          <div>
            <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black text-gray-900 tracking-tight italic">HOT DEALS</h1>
                <span className="bg-orange-100 text-orange-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">HIGH SCORE</span>
            </div>
            <p className="text-gray-500 font-medium">Showing {products.length} of {totalProducts} scored fashion deals.</p>
          </div>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="md:hidden flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-black text-sm shadow-lg"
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
              ? 'fixed inset-0 z-[60] bg-white p-6 overflow-y-auto' 
              : 'hidden md:block md:w-[280px] md:min-w-[280px] shrink-0 md:sticky md:top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 custom-scrollbar bg-white p-5 rounded-3xl border border-gray-100 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
             <h3 className="font-black text-gray-900 flex items-center gap-2 tracking-tighter uppercase text-xs">
               <Filter size={16} className="text-primary"/> DEAL FILTERS
             </h3>
             {isSidebarOpen && (
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-gray-100 rounded-full">
                    <X size={18}/>
                </button>
             )}
          </div>

          <div className="space-y-6">
            {/* Min Discount Selector */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Min Discount %</label>
                <div className="grid grid-cols-4 gap-1">
                    {['30', '40', '50', '70'].map(d => (
                        <button
                            key={d}
                            onClick={() => setMinDiscount(minDiscount === d ? '' : d)}
                            className={`py-2 rounded-xl text-[10px] font-black border transition-all ${
                                minDiscount === d 
                                    ? 'bg-orange-600 border-orange-600 text-white shadow-md' 
                                    : 'bg-gray-50 border-transparent text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {d}%+
                        </button>
                    ))}
                </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Budget Range (₹)</label>
                <div className="grid grid-cols-2 gap-2">
                    <input 
                        type="number" 
                        placeholder="Min ₹" 
                        className="w-full px-3 py-2 bg-gray-50 border-none rounded-xl text-xs font-black"
                        value={priceMin}
                        onChange={(e) => setPriceMin(e.target.value)}
                    />
                    <input 
                        type="number" 
                        placeholder="Max ₹" 
                        className="w-full px-3 py-2 bg-gray-50 border-none rounded-xl text-xs font-black"
                        value={priceMax}
                        onChange={(e) => setPriceMax(e.target.value)}
                    />
                </div>
            </div>

            {/* Gender */}
            <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Gender</label>
                <select 
                    className="w-full px-3 py-2.5 bg-gray-50 border-none rounded-xl text-xs font-black cursor-pointer" 
                    value={gender} 
                    onChange={(e) => setGender(e.target.value)}
                >
                    <option value="">All Genders</option>
                    {['Men', 'Women', 'Unisex', 'Boys', 'Girls'].map(g => <option key={g} value={g}>{g}</option>)}
                </select>
            </div>

            {/* Brands */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Brands ({selectedBrands.length})</label>
              <div className="max-h-48 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
                 {brandsList.map(b => (
                    <button 
                        key={b} 
                        onClick={() => toggleBrand(b)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[11px] font-bold transition-all ${selectedBrands.includes(b) ? 'bg-primary text-white shadow-sm' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                    >
                        <span>{b}</span>
                        {selectedBrands.includes(b) && <Check size={12}/>}
                    </button>
                 ))}
              </div>
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Categories ({selectedCategories.length})</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
                 {categoriesList.map(c => (
                    <button 
                        key={c} 
                        onClick={() => toggleCategory(c)}
                        className={`px-2 py-2 rounded-xl text-[10px] font-bold text-center border transition-all ${selectedCategories.includes(c) ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'}`}
                    >
                        {c}
                    </button>
                 ))}
              </div>
            </div>

            {/* Reset */}
            <button 
               onClick={clearFilters}
               className="w-full py-3 bg-gray-900 text-white font-black rounded-2xl text-xs tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <RotateCcw size={14} /> RESET FILTERS
            </button>
          </div>
        </aside>

        {/* Results Grid */}
        <main className="flex-1 min-w-0 w-full">
          {loading ? (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
              <PremiumLoader message="Hunting for hot deals..." />
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.length === 0 ? (
                  <div className="col-span-full flex flex-col items-center justify-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                      <Flame size={48} className="text-gray-200 mb-4" />
                      <p className="text-gray-500 font-black uppercase text-xs tracking-widest">No deals found for selected criteria.</p>
                      <button onClick={clearFilters} className="mt-4 text-primary font-bold text-sm underline">Reset filters</button>
                  </div>
                ) : (
                  products.map((product: any) => (
                    <a 
                      href={product.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      key={product._id} 
                      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group flex flex-col cursor-pointer h-full"
                    >
                      <div className="relative h-64 overflow-hidden bg-gray-50">
                        <img 
                          src={product.image || 'https://via.placeholder.com/300x400'} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 flex flex-col gap-1">
                          <div className="bg-white/95 backdrop-blur-md text-primary text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-tight shadow-sm flex items-center gap-1 border border-primary/10">
                            <Award size={12} /> {product.dealScore} INTEL
                          </div>
                        </div>
                        <div className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1.5 rounded-lg shadow-lg">
                          {product.discountPercent}% OFF
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-[10px] text-primary font-black uppercase tracking-widest">{product.brand}</p>
                          <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{product.category}</span>
                        </div>
                        <h3 className="text-xs font-bold text-gray-900 line-clamp-2 h-9 mb-4 group-hover:text-primary transition-colors leading-tight">
                          {product.name}
                        </h3>
                        <div className="mt-auto">
                          <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl font-black text-gray-900 tracking-tight">₹{product.currentPrice?.toLocaleString()}</span>
                            {product.mrp > product.currentPrice && (
                              <span className="text-[11px] text-gray-400 font-bold line-through">₹{product.mrp?.toLocaleString()}</span>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-center gap-2 w-full py-3 bg-primary group-hover:bg-blue-700 text-white text-[11px] font-black rounded-xl uppercase transition-colors shadow-md">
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
                    className="bg-primary text-white px-10 py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-blue-600 transition-all disabled:opacity-50"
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
