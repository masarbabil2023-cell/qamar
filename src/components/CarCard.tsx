import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Gauge, MessageCircle, Phone, ArrowLeft } from 'lucide-react';
import { Car } from '../types';
import { cn } from '../lib/utils';

interface CarCardProps {
  car: Car;
  variant?: 'grid' | 'list';
}

export const CarCard: React.FC<CarCardProps> = ({ car, variant = 'grid' }) => {
  const isGrid = variant === 'grid';

  return (
    <div className={cn(
      "bg-white rounded-2xl overflow-hidden shadow-md card-hover border border-brand-gray flex",
      isGrid ? "flex-col" : "flex-row h-48 md:h-64"
    )}>
      {/* Image Section */}
      <div className={cn(
        "relative overflow-hidden",
        isGrid ? "aspect-[4/3]" : "w-1/3 md:w-1/4"
      )}>
        <img 
          src={car.images[0]} 
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {car.isHotDeal && (
          <div className="absolute top-3 right-3 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            عرض ساخن
          </div>
        )}
        {car.condition === 'جديد' && (
          <div className="absolute top-3 left-3 bg-brand-dark text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            زيرو
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg leading-tight">
            {car.brand} {car.model} {car.year}
          </h3>
          <div className="text-brand-accent font-black text-xl">
            {car.price.toLocaleString()} {car.currency}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-brand-muted text-sm mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {car.city}
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="w-3 h-3" />
            {car.mileage.toLocaleString()} كم
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {car.year}
          </div>
        </div>

        <div className="mt-auto flex gap-2 pt-4 border-t border-brand-gray">
          <Link 
            to={`/car/${car.id}`}
            className="flex-1 btn-secondary py-2 px-0 text-xs flex items-center justify-center gap-1"
          >
            التفاصيل
            <ArrowLeft className="w-3 h-3" />
          </Link>
          <a 
            href={`https://wa.me/${car.seller.whatsapp}`}
            className="p-2 bg-green-100 text-green-600 rounded-xl hover:bg-green-600 hover:text-white transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
          <a 
            href={`tel:${car.seller.phone}`}
            className="p-2 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};
