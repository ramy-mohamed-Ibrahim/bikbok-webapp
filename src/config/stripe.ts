/**
 * Stripe configuration
 */

// Test Stripe publishable keys (replace with your actual keys)
export const STRIPE_CONFIG = {
  // Test mode key - replace with your actual test key
  publishableKey: 'pk_test_51234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqrstuvwxyz',
  
  // Currency configuration
  currency: 'usd',
  
  // Coin packages configuration
  coinPackages: [
    { coins: 10, price: 10, popular: false, description: 'Starter Pack' },
    { coins: 50, price: 50, popular: false, description: 'Value Pack' },
    { coins: 100, price: 100, popular: true, bonus: 10, description: 'Popular Choice' },
    { coins: 500, price: 500, popular: false, bonus: 50, description: 'Big Spender' },
    { coins: 1000, price: 1000, popular: false, bonus: 150, description: 'Ultimate Pack' }
  ]
};

/**
 * Create payment intent on server (mock implementation)
 */
export const createPaymentIntent = async (amount: number, currency: string = 'usd') => {
  // In a real app, this would call your backend API
  // For demo purposes, we'll return a mock success response
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        client_secret: 'pi_mock_client_secret_123456789',
        status: 'requires_payment_method'
      });
    }, 1000);
  });
};
