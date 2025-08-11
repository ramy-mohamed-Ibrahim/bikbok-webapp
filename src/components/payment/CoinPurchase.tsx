/**
 * Coin purchase component with Stripe payment integration
 */
import React, { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { CreditCard, DollarSign, Coins, X, Check, AlertCircle } from 'lucide-react';
import { User } from '../../types';
import { updateUserCoins } from '../../utils/userAuth';
import { STRIPE_CONFIG } from '../../config/stripe';

// Initialize Stripe
const stripePromise = loadStripe(STRIPE_CONFIG.publishableKey);

interface CoinPurchaseProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onCoinsUpdated: (newAmount: number) => void;
}

const coinPackages = STRIPE_CONFIG.coinPackages;

const CheckoutForm: React.FC<{
  selectedPackage: typeof coinPackages[0];
  currentUser: User;
  onSuccess: (coins: number) => void;
  onError: (error: string) => void;
}> = ({ selectedPackage, currentUser, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);

    const cardElement = elements.getElement(CardElement);
    
    if (!cardElement) {
      onError('Card element not found');
      setIsProcessing(false);
      return;
    }

    try {
      // In a real app, you would create payment intent on your server
      // For demo purposes, we'll simulate a successful payment
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success
      const totalCoins = selectedPackage.coins + (selectedPackage.bonus || 0);
      const newCoinAmount = (currentUser.coins || 0) + totalCoins;
      
      updateUserCoins(currentUser.id, newCoinAmount);
      onSuccess(newCoinAmount);
      
    } catch (error) {
      onError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-2">Order Summary</h3>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">{selectedPackage.coins} Coins</span>
          <span className="font-medium">${selectedPackage.price}</span>
        </div>
        {selectedPackage.bonus && (
          <div className="flex justify-between items-center mb-2 text-green-600">
            <span>Bonus Coins</span>
            <span>+{selectedPackage.bonus}</span>
          </div>
        )}
        <div className="border-t pt-2 flex justify-between items-center font-semibold">
          <span>Total: {selectedPackage.coins + (selectedPackage.bonus || 0)} Coins</span>
          <span>${selectedPackage.price}</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Payment Information
        </label>
        <div className="border border-gray-300 rounded-lg p-3">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
              },
            }}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Processing Payment...
          </>
        ) : (
          <>
            <CreditCard className="w-5 h-5 mr-2" />
            Pay ${selectedPackage.price}
          </>
        )}
      </button>
    </form>
  );
};

const CoinPurchase: React.FC<CoinPurchaseProps> = ({ isOpen, onClose, currentUser, onCoinsUpdated }) => {
  const [selectedPackage, setSelectedPackage] = useState(coinPackages[2]); // Default to popular package
  const [showCheckout, setShowCheckout] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSuccess = (newCoinAmount: number) => {
    setPurchaseSuccess(true);
    onCoinsUpdated(newCoinAmount);
    setTimeout(() => {
      onClose();
      setPurchaseSuccess(false);
      setShowCheckout(false);
    }, 2000);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setTimeout(() => setError(''), 5000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Coins className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Purchase Coins</h2>
              <p className="text-sm text-gray-600">Current balance: {currentUser.coins || 0} coins</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          {purchaseSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Purchase Successful!</h3>
              <p className="text-gray-600">Your coins have been added to your account.</p>
            </div>
          ) : showCheckout ? (
            <div>
              <button
                onClick={() => setShowCheckout(false)}
                className="mb-4 text-blue-500 hover:text-blue-600 flex items-center"
              >
                ← Back to packages
              </button>
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  selectedPackage={selectedPackage}
                  currentUser={currentUser}
                  onSuccess={handleSuccess}
                  onError={handleError}
                />
              </Elements>
              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                  <span className="text-red-700">{error}</span>
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Choose a Package</h3>
                <p className="text-gray-600">1 Coin = $1 USD • Use coins for gifts, tips, and premium features</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {coinPackages.map((pkg, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`relative p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      selectedPackage === pkg
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${pkg.popular ? 'ring-2 ring-yellow-400' : ''}`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                          POPULAR
                        </span>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <Coins className="w-8 h-8 text-yellow-500 mr-2" />
                        <span className="text-2xl font-bold text-gray-900">{pkg.coins}</span>
                      </div>
                      
                      {pkg.bonus && (
                        <div className="mb-2">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                            +{pkg.bonus} BONUS
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-center text-gray-600 mb-2">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span className="text-xl font-semibold">{pkg.price}</span>
                      </div>
                      
                      {pkg.bonus && (
                        <div className="text-sm text-green-600 font-medium">
                          Total: {pkg.coins + pkg.bonus} coins
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Continue to Payment
              </button>

              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Secure Payment</h4>
                <p className="text-sm text-gray-600">
                  Your payment is processed securely through Stripe. We never store your payment information.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinPurchase;
