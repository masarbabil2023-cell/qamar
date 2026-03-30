import React, { useState } from 'react';
import { Search, Filter, Grid, List, ChevronDown, Car } from 'lucide-react';
import { MOCK_CARS } from '../types';
import { CarCard } from '../components/CarCard';
import { cn } from '../lib/utils';

export const Listings = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCars = MOCK_CARS.filter(car => 
    car.brand.includes(searchQuery) || car.model.includes(searchQuery)
  );

  return (
    <div className="pt-24 pb-20 px-4 min-h-screen bg-brand-gray">
      <div className="max-w-7xl mx-auto">
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-4xl font-black mb-6">السيارات المعروضة</h1>
          
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input 
                type="text" 
                placeholder="ابحث عن سيارة (مثلاً: تويوتا لاند كروزر)..."
                className="w-full bg-white border-none rounded-2xl py-4 pr-12 pl-4 shadow-sm focus:ring-2 focus:ring-brand-accent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <button className="bg-white px-6 py-4 rounded-2xl shadow-sm font-bold flex items-center gap-2 hover:bg-brand-dark hover:text-white transition-all">
                <Filter className="w-5 h-5" />
                تصفية
              </button>
              
              <div className="bg-white p-1 rounded-2xl shadow-sm flex">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    "p-3 rounded-xl transition-all",
                    viewMode === 'grid' ? "bg-brand-dark text-white" : "text-brand-muted hover:bg-brand-gray"
                  )}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={cn(
                    "p-3 rounded-xl transition-all",
                    viewMode === 'list' ? "bg-brand-dark text-white" : "text-brand-muted hover:bg-brand-gray"
                  )}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Sidebar (Mobile Hidden) & Results */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-72 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-8">
              <div>
                <h3 className="font-bold mb-4 flex justify-between items-center">
                  الماركة
                  <ChevronDown className="w-4 h-4" />
                </h3>
                <div className="space-y-2">
                  {['تويوتا', 'هيونداي', 'كيا', 'نيسان'].map(brand => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-brand-gray text-brand-accent focus:ring-brand-accent" />
                      <span className="group-hover:text-brand-accent transition-colors">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-4 flex justify-between items-center">
                  السعر
                  <ChevronDown className="w-4 h-4" />
                </h3>
                <div className="space-y-4">
                  <input type="range" className="w-full accent-brand-accent" />
                  <div className="flex justify-between text-sm font-bold">
                    <span>$5,000</span>
                    <span>$150,000</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold mb-4 flex justify-between items-center">
                  سنة الصنع
                  <ChevronDown className="w-4 h-4" />
                </h3>
                <select className="w-full bg-brand-gray border-none rounded-xl p-3 outline-none">
                  <option>الكل</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid' ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
            )}>
              {filteredCars.map(car => (
                <CarCard key={car.id} car={car} variant={viewMode} />
              ))}
            </div>
            
            {filteredCars.length === 0 && (
              <div className="text-center py-20">
                <Car className="w-20 h-20 text-brand-gray mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-brand-muted">لا توجد نتائج تطابق بحثك</h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
