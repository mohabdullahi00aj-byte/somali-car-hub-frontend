import React, { useState } from 'react';
import { CarListing } from '@/types';

interface PaymentModalProps {
  car: CarListing | null;
  onClose: () => void;
  onConfirmPayment: (method: string, type: string, amount: number) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ car, onClose, onConfirmPayment }) => {
  const [paymentMethod, setPaymentMethod] = useState<'edahab' | 'zaad' | 'paypal'>('edahab');
  const [paymentType, setPaymentType] = useState<'deposit' | 'full'>('full');
  const [phoneNumber, setPhoneNumber] = useState('');

  if (!car) return null;

  const depositAmount = car.price_usd * 0.2;
  const amount = paymentType === 'deposit' ? depositAmount : car.price_usd;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmPayment(paymentMethod, paymentType, amount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Payment</h2>
          <button onClick={onClose} className="text-gray-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Payment Type</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input type="radio" value="full" checked={paymentType === 'full'} onChange={(e) => setPaymentType(e.target.value as 'full')} className="mr-2" />
                Full Payment (${car.price_usd.toLocaleString()})
              </label>
              <label className="flex items-center">
                <input type="radio" value="deposit" checked={paymentType === 'deposit'} onChange={(e) => setPaymentType(e.target.value as 'deposit')} className="mr-2" />
                Deposit 20% (${depositAmount.toLocaleString()})
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {['edahab', 'zaad', 'paypal'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method as any)}
                  className={`py-2 px-3 rounded-lg border-2 ${paymentMethod === method ? 'border-blue-600 bg-blue-50' : 'border-gray-300'}`}
                >
                  {method.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {(paymentMethod === 'edahab' || paymentMethod === 'zaad') && (
            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="252-XX-XXX-XXXX"
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between mb-2">
              <span>Amount:</span>
              <span className="font-bold">${amount.toLocaleString()}</span>
            </div>
          </div>

          <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
            Confirm Payment
          </button>
        </form>
      </div>
    </div>
  );
};
