import React, { useState } from 'react';
import { CarListing } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface CarDetailModalProps {
  car: CarListing | null;
  onClose: () => void;
  onContact: (car: CarListing) => void;
  onMakePayment: (car: CarListing) => void;
}

export const CarDetailModal: React.FC<CarDetailModalProps> = ({ car, onClose, onContact, onMakePayment }) => {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!car) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold">{car.make} {car.model}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="relative">
          <img src={car.images[currentImageIndex]} alt={car.model} className="w-full h-64 object-cover" />
          {car.images.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><span className="font-semibold">{t('year')}:</span> {car.year}</div>
            <div><span className="font-semibold">Mileage:</span> {car.mileage.toLocaleString()} km</div>
            <div><span className="font-semibold">{t('transmission')}:</span> {car.transmission}</div>
            <div><span className="font-semibold">{t('location')}:</span> {car.location}</div>
          </div>

          <div>
            <p className="text-3xl font-bold text-blue-600">${car.price_usd.toLocaleString()}</p>
            <p className="text-gray-600">{car.price_sos.toLocaleString()} {t('sos')}</p>
          </div>

          {car.description && (
            <div>
              <h3 className="font-semibold mb-2">Description:</h3>
              <p className="text-gray-700">{car.description}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => onContact(car)} className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
              {t('contactSeller')}
            </button>
            <button onClick={() => onMakePayment(car)} className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              {t('makeOffer')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
