import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import { CarCard } from './CarCard';
import { FilterBar } from './FilterBar';
import { CarDetailModal } from './CarDetailModal';
import { PaymentModal } from './PaymentModal';
import { ChatModal } from './ChatModal';
import { BottomNav } from './BottomNav';
import { AuthModal } from './AuthModal';
import { ProfilePage } from './ProfilePage';
import { AddListingForm } from './AddListingForm';
import { CarListing } from '@/types';
import { mockCars } from '@/data/mockCars';
import { additionalCars } from '@/data/moreCars';
import { finalCars } from '@/data/finalCars';
import { supabase } from '@/lib/supabase';

const AppContent: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('home');
  const [cars, setCars] = useState<CarListing[]>([...mockCars, ...additionalCars, ...finalCars]);
  const [filteredCars, setFilteredCars] = useState<CarListing[]>(cars);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedTransmission, setSelectedTransmission] = useState('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [selectedCar, setSelectedCar] = useState<CarListing | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showAddListing, setShowAddListing] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let filtered = cars;

    if (searchTerm) {
      filtered = filtered.filter(car =>
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedBrand !== 'All') {
      filtered = filtered.filter(car => car.make === selectedBrand);
    }

    if (selectedTransmission !== 'all') {
      filtered = filtered.filter(car => car.transmission === selectedTransmission);
    }

    if (minPrice > 0) {
      filtered = filtered.filter(car => car.price_usd >= minPrice);
    }

    if (maxPrice < 100000) {
      filtered = filtered.filter(car => car.price_usd <= maxPrice);
    }

    setFilteredCars(filtered);
  }, [searchTerm, selectedBrand, selectedTransmission, minPrice, maxPrice, cars]);

  const handleToggleFavorite = (carId: string) => {
    setFavorites(prev =>
      prev.includes(carId) ? prev.filter(id => id !== carId) : [...prev, carId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">SomaliCar Hub</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'so' : 'en')}
              className="px-3 py-1 bg-gray-100 rounded-lg text-sm font-medium"
            >
              {language === 'en' ? 'SO' : 'EN'}
            </button>
            {user ? (
              <button
                onClick={() => setShowAddListing(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                + Add Car
              </button>
            ) : (
              <button
                onClick={() => setShowAuth(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {activeTab === 'home' && (
        <>
          <div className="relative h-64 bg-gradient-to-r from-blue-600 to-blue-800">
            <img
              src="https://d64gsuwffb70l.cloudfront.net/6910d0186e0372212286ceb2_1762709617354_aa9cda19.webp"
              alt="Hero"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
              <h2 className="text-3xl font-bold mb-2">Find Your Perfect Car</h2>
              <p className="text-lg">Raadi baabuurka ku habboon</p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-4">
            <FilterBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedBrand={selectedBrand}
              setSelectedBrand={setSelectedBrand}
              selectedTransmission={selectedTransmission}
              setSelectedTransmission={setSelectedTransmission}
              minPrice={minPrice}
              setMinPrice={setMinPrice}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 pb-8">
            <h3 className="text-2xl font-bold mb-4">{t('featuredCars')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCars.map(car => (
                <CarCard
                  key={car.id}
                  car={car}
                  onViewDetails={(car) => setSelectedCar(car)}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={favorites.includes(car.id)}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {activeTab === 'favorites' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h3 className="text-2xl font-bold mb-4">{t('favorites')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cars.filter(car => favorites.includes(car.id)).map(car => (
              <CarCard
                key={car.id}
                car={car}
                onViewDetails={(car) => setSelectedCar(car)}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={true}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'profile' && user && <ProfilePage user={user} />}

      {selectedCar && !showPayment && !showChat && (
        <CarDetailModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onContact={(car) => { setSelectedCar(car); setShowChat(true); }}
          onMakePayment={(car) => {
            if (!user) { setShowAuth(true); return; }
            setSelectedCar(car);
            setShowPayment(true);
          }}
        />
      )}

      {showPayment && (
        <PaymentModal
          car={selectedCar}
          onClose={() => setShowPayment(false)}
          onConfirmPayment={(method, type, amount) => {
            alert(`Payment of $${amount} via ${method} (${type}) confirmed!`);
            setShowPayment(false);
            setSelectedCar(null);
          }}
        />
      )}

      {showChat && (
        <ChatModal
          car={selectedCar}
          onClose={() => setShowChat(false)}
          onSendMessage={(msg) => console.log('Message sent:', msg)}
        />
      )}

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onSuccess={() => {
            setShowAuth(false);
            alert('Successfully logged in!');
          }}
        />
      )}

      {showAddListing && (
        <AddListingForm
          onClose={() => setShowAddListing(false)}
          onSuccess={() => {
            setShowAddListing(false);
            alert('Listing submitted for approval!');
          }}
        />
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default function AppLayout() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
