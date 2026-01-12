import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface FilterBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedBrand: string;
  setSelectedBrand: (brand: string) => void;
  selectedTransmission: string;
  setSelectedTransmission: (transmission: string) => void;
  minPrice: number;
  setMinPrice: (price: number) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
}

const brands = ['All', 'Toyota', 'Honda', 'Nissan', 'Hyundai', 'Suzuki', 'Mitsubishi'];

export const FilterBar: React.FC<FilterBarProps> = ({
  searchTerm,
  setSearchTerm,
  selectedBrand,
  setSelectedBrand,
  selectedTransmission,
  setSelectedTransmission,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-3">
      <input
        type="text"
        placeholder={t('searchCars')}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      
      <div className="grid grid-cols-2 gap-3">
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>

        <select
          value={selectedTransmission}
          onChange={(e) => setSelectedTransmission(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">{t('transmission')}</option>
          <option value="manual">{t('manual')}</option>
          <option value="automatic">{t('automatic')}</option>
        </select>
      </div>

      <div className="flex gap-3">
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice || ''}
          onChange={(e) => setMinPrice(Number(e.target.value))}
          className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice || ''}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </div>
  );
};
