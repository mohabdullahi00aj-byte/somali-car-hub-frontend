import React from 'react';
import { CarListing } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface CarCardProps {
  car: CarListing;
  onViewDetails: (car: CarListing) => void;
  onToggleFavorite: (carId: string) => void;
  isFavorite: boolean;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onViewDetails, onToggleFavorite, isFavorite }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative">
        <img 
          src={car.images[0]} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => onToggleFavorite(car.id)}
          className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
        >
          <svg className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : 'fill-gray-300'}`} viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900">{car.make} {car.model}</h3>
        <p className="text-sm text-gray-600">{car.year} • {car.mileage.toLocaleString()} km</p>
        <p className="text-sm text-gray-600">{car.transmission === 'manual' ? t('manual') : t('automatic')}</p>
        <div className="mt-2 flex justify-between items-center">
          <div>
            <p className="text-xl font-bold text-blue-600">${car.price_usd.toLocaleString()}</p>
            <p className="text-xs text-gray-500">{car.price_sos.toLocaleString()} {t('sos')}</p>
          </div>
        </div>
        <button
          onClick={() => onViewDetails(car)}
          className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {t('viewDetails')}
        </button>
      </div>
    </div>
  );
};
