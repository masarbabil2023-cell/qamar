import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, Calendar, Gauge, MessageCircle, Phone, 
  ChevronRight, Share2, Heart, ShieldCheck, 
  Fuel, Settings, Info, ArrowRight 
} from 'lucide-react';
import { MOCK_CARS } from '../types';
import { motion } from 'motion/react';

export const CarDetail = () => {
  const { id } = useParams();
  const car = MOCK_CARS.find(c => c.id === id);

  if (!car) return <div className="pt-32 text-center">السيارة غير موجودة</div>;

  return (
    <div className="pt-24 pb-20 px-4 bg-brand-gray min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-brand-muted mb-8">
          <Link to="/" className="hover:text-brand-accent">الرئيسية</Link>
          <ChevronRight className="w-4 h-4 rotate-180" />
          <Link to="/listings" className="hover:text-brand-accent">السيارات</Link>
          <ChevronRight className="w-4 h-4 rotate-180" />
          <span className="text-brand-dark font-bold">{car.brand} {car.model}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm">
              <div className="aspect-[16/9] relative">
                <img 
                  src={car.images[0]} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  <button className="p-3 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-4 grid grid-cols-4 gap-4">
                {car.images.map((img, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-brand-accent transition-all">
                    <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm">
              <h2 className="text-2xl font-bold mb-6">الوصف</h2>
              <p className="text-brand-muted leading-relaxed whitespace-pre-line">
                {car.description}
              </p>
              
              <div className="mt-10">
                <h3 className="font-bold mb-4">المميزات</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {car.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm bg-brand-gray p-3 rounded-xl">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Price & Quick Info */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm sticky top-24">
              <div className="mb-6">
                <h1 className="text-3xl font-black mb-2">{car.brand} {car.model}</h1>
                <div className="text-3xl font-black text-brand-accent">
                  {car.price.toLocaleString()} {car.currency}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-brand-gray p-4 rounded-2xl">
                  <Calendar className="w-5 h-5 text-brand-accent mb-2" />
                  <div className="text-xs text-brand-muted">السنة</div>
                  <div className="font-bold">{car.year}</div>
                </div>
                <div className="bg-brand-gray p-4 rounded-2xl">
                  <Gauge className="w-5 h-5 text-brand-accent mb-2" />
                  <div className="text-xs text-brand-muted">المسافة</div>
                  <div className="font-bold">{car.mileage.toLocaleString()} كم</div>
                </div>
                <div className="bg-brand-gray p-4 rounded-2xl">
                  <Fuel className="w-5 h-5 text-brand-accent mb-2" />
                  <div className="text-xs text-brand-muted">الوقود</div>
                  <div className="font-bold">{car.fuelType}</div>
                </div>
                <div className="bg-brand-gray p-4 rounded-2xl">
                  <Settings className="w-5 h-5 text-brand-accent mb-2" />
                  <div className="text-xs text-brand-muted">ناقل الحركة</div>
                  <div className="font-bold">{car.transmission}</div>
                </div>
              </div>

              <div className="space-y-3">
                <a 
                  href={`https://wa.me/${car.seller.whatsapp}`}
                  className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  تواصل عبر واتساب
                </a>
                <a 
                  href={`tel:${car.seller.phone}`}
                  className="w-full bg-brand-dark text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand-dark/90 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  اتصال مباشر
                </a>
              </div>

              <div className="mt-8 pt-8 border-t border-brand-gray">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center">
                    <Info className="w-6 h-6 text-brand-muted" />
                  </div>
                  <div>
                    <div className="text-xs text-brand-muted">البائع</div>
                    <div className="font-bold">{car.seller.name}</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sm text-brand-muted">
                  <MapPin className="w-4 h-4" />
                  {car.city}، العراق
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
