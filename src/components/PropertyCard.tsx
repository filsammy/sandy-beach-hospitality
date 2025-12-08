import React from 'react';
import { Property } from '@/lib/types';
import { MapPin, ArrowRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <div id={property.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-ocean-900/10 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02]">
      <div className="relative h-80 overflow-hidden rounded-t-3xl">
        <img
          src={property.imageUrl}
          alt={property.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        <div className="absolute top-4 right-4 bg-white/95 px-4 py-2 text-sm font-bold text-ocean-900 shadow-md rounded-full">
          From ${property.priceStart}/night
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center text-ocean-600 mb-3 text-sm font-bold uppercase tracking-wide">
          <MapPin size={16} className="mr-1" />
          {property.location}
        </div>
        <h3 className="text-3xl font-serif font-black italic text-slate-900 mb-4 group-hover:text-ocean-600 transition-colors leading-none">
          {property.name}
        </h3>
        <p className="text-slate-600 font-medium leading-relaxed mb-6 text-base line-clamp-3">
          {property.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {property.features.slice(0, 3).map((feat, idx) => (
            <span key={idx} className="text-xs font-bold bg-ocean-50 text-ocean-700 px-3 py-1.5 rounded-full border border-ocean-100">
              {feat}
            </span>
          ))}
        </div>

        <button className="w-full py-3 rounded-full border-2 border-slate-100 flex justify-center items-center text-slate-800 font-bold group/btn hover:border-ocean-500 hover:text-ocean-600 hover:bg-ocean-50 transition-all">
          Explore Details
          <ArrowRight size={18} className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;