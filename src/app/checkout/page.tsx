'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { t } from '@/lib/i18n';
import { Dress } from '@/types/dress';
import { getOptimizedImage } from '@/lib/cloudinary';

// Define the form data type
interface CheckoutFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingStreet: string;
  shippingCity: string;
  shippingProvince: string;
  shippingPostalCode: string;
  shippingCountry: string;
  paymentMethod: 'cash' | 'digital';
  notes: string;
}

// Define the cart item type
interface CartItem extends Dress {
  quantity: number;
}

const CheckoutPage = () => {
  const router = useRouter();
  const { locale, dir } = useLocale();
  const { favoriteDressIds } = useFavorites();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [formData, setFormData] = useState<CheckoutFormData>({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    shippingStreet: '',
    shippingCity: '',
    shippingProvince: '',
    shippingPostalCode: '',
    shippingCountry: 'Pakistan',
    paymentMethod: 'cash',
    notes: ''
  });
  const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});
  const [loading, setLoading] = useState(false);
  const [bargainMode, setBargainMode] = useState(false);

  // Load cart items from favorites (or wherever they're stored)
  useEffect(() => {
    // In a real implementation, cart items would come from a cart context or local storage
    // For now, we'll use the favorites as the cart
    const loadCartItems = async () => {
      try {
        // Simulate loading cart items
        // In a real app, this would fetch from a cart service or local storage
        const items: CartItem[] = [];

        // Convert favorite IDs to cart items
        favoriteDressIds.forEach(dressId => {
          // In a real implementation, fetch the actual dress details
          // For now, we'll create a mock item
          items.push({
            id: dressId,
            title: { en: `Dress ${dressId}`, ur: `لباس ${dressId}`, ar: `فستان ${dressId}`, fa: `لباس ${dressId}` },
            category: 'traditional',
            colors: ['burgundy'],
            images: ['/images/default-dress.jpg'],
            demand_score: 7,
            trending: true,
            quantity: 1
          });
        });

        setCartItems(items);
      } catch (error) {
        console.error('Error loading cart items:', error);
      }
    };

    loadCartItems();
  }, [favoriteDressIds]);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.demand_score * 1000 * item.quantity), 0); // Simplified price calculation
  const tax = subtotal * 0.05; // 5% tax
  const shipping = 500; // Fixed shipping
  const total = subtotal + tax + shipping;

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof CheckoutFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Partial<CheckoutFormData> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = t('pleaseEnterName', locale);
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = t('pleaseEnterPhone', locale);
    } else {
      // Basic phone validation
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(formData.customerPhone)) {
        newErrors.customerPhone = t('pleaseEnterValidPhone', locale);
      }
    }

    if (!formData.shippingStreet.trim()) {
      newErrors.shippingStreet = t('pleaseEnterAddress', locale);
    }

    if (!formData.shippingCity.trim()) {
      newErrors.shippingCity = t('pleaseEnterCity', locale);
    }

    if (!formData.shippingProvince.trim()) {
      newErrors.shippingProvince = t('pleaseEnterProvince', locale);
    }

    if (!formData.shippingPostalCode.trim()) {
      newErrors.shippingPostalCode = t('pleaseEnterPostalCode', locale);
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent, isBargain: boolean = false) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Prepare order data
      const orderData = {
        customer_name: formData.customerName,
        customer_phone: formData.customerPhone,
        customer_email: formData.customerEmail,
        customer_language: locale,
        shipping_address: {
          street: formData.shippingStreet,
          city: formData.shippingCity,
          province: formData.shippingProvince,
          postal_code: formData.shippingPostalCode,
          country: formData.shippingCountry
        },
        order_items: cartItems.map(item => ({
          dress_id: item.id,
          quantity: item.quantity,
          unit_price: item.demand_score * 1000, // Simplified price calculation
          dress_snapshot: {
            title: item.title,
            category: item.category,
            colors: item.colors,
            images: item.images,
            demand_score: item.demand_score
          }
        })),
        subtotal,
        tax_amount: tax,
        shipping_cost: shipping,
        total_price: total,
        currency: 'PKR',
        payment_method: formData.paymentMethod,
        notes: formData.notes,
        escalation_requested: isBargain,
        status: isBargain ? 'bargaining' : 'pending'
      };

      // Submit to backend service
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Order created:', result);

        // Navigate to success page
        router.push(`/checkout/success?orderId=${result.orderId}`);
      } else {
        throw new Error('Failed to create order');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      // Show error message to user
    } finally {
      setLoading(false);
    }
  };

  // Handle bargain request
  const handleBargainRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setBargainMode(true);
    handleSubmit(e, true);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-neutral-800">
              {t('checkoutTitle', locale)}
            </h1>
            <p className="text-neutral-600 mt-2">
              {t('checkoutSubtitle', locale)}
            </p>
          </div>

          <div className={`grid grid-cols-1 ${cartItems.length > 0 ? 'lg:grid-cols-3' : ''} gap-8`}>
            {/* Order Summary - Always visible */}
            <div className={`${cartItems.length > 0 ? 'lg:col-span-1' : 'col-span-full'}`}>
              <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 sticky top-8">
                <h2 className="text-xl font-bold text-neutral-800 mb-4">
                  {t('orderSummary', locale)}
                </h2>

                {cartItems.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-neutral-500">{t('emptyCart', locale)}</p>
                    <button
                      onClick={() => router.push('/collections')}
                      className="mt-4 px-4 py-2 bg-brand-primary-600 text-white rounded-md hover:bg-brand-primary-700 transition-colors"
                    >
                      {t('browseDresses', locale)}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-neutral-100">
                          {/* Dress Image - Maintaining 3:4 ratio */}
                          <div className="w-16 h-20 flex-shrink-0">
                            <img
                              src={getOptimizedImage(item.images[0] || '/images/default-dress.jpg', 'thumbnail')}
                              alt={item.title[locale]}
                              className="w-full h-full object-cover rounded-md"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-neutral-800 truncate">
                              {item.title[locale]}
                            </h3>
                            <p className="text-sm text-neutral-500">
                              {t('quantity', locale)}: {item.quantity}
                            </p>
                            <p className="text-sm font-medium text-brand-primary-700">
                              {(item.demand_score * 1000 * item.quantity).toLocaleString()} PKR
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-neutral-200 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-neutral-600">{t('subtotal', locale)}</span>
                        <span className="font-medium">{subtotal.toLocaleString()} PKR</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">{t('tax', locale)}</span>
                        <span className="font-medium">{tax.toLocaleString()} PKR</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-600">{t('shipping', locale)}</span>
                        <span className="font-medium">{shipping.toLocaleString()} PKR</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-neutral-200">
                        <span className="text-lg font-bold text-neutral-800">{t('total', locale)}</span>
                        <span className="text-lg font-bold text-neutral-800">{total.toLocaleString()} PKR</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Checkout Form - Visible only if there are items in cart */}
            {cartItems.length > 0 && (
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
                  <h2 className="text-xl font-bold text-neutral-800 mb-6">
                    {t('shippingInformation', locale)}
                  </h2>

                  <form onSubmit={bargainMode ? handleBargainRequest : handleSubmit} className="space-y-6">
                    {/* Customer Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="customerName" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t('fullName', locale)}
                        </label>
                        <input
                          type="text"
                          id="customerName"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                            dir === 'rtl' ? 'text-right' : 'text-left'
                          } ${errors.customerName ? 'border-red-500' : 'border-neutral-300'}`}
                          placeholder={t('enterFullName', locale)}
                        />
                        {errors.customerName && (
                          <p className="mt-1 text-sm text-red-600">{errors.customerName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="customerPhone" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t('whatsappNumber', locale)}
                        </label>
                        <input
                          type="tel"
                          id="customerPhone"
                          name="customerPhone"
                          value={formData.customerPhone}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                            dir === 'rtl' ? 'text-right' : 'text-left'
                          } ${errors.customerPhone ? 'border-red-500' : 'border-neutral-300'}`}
                          placeholder={t('enterPhone', locale)}
                        />
                        {errors.customerPhone && (
                          <p className="mt-1 text-sm text-red-600">{errors.customerPhone}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label htmlFor="customerEmail" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t('email', locale)}
                        </label>
                        <input
                          type="email"
                          id="customerEmail"
                          name="customerEmail"
                          value={formData.customerEmail}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                            dir === 'rtl' ? 'text-right' : 'text-left'
                          } ${errors.customerEmail ? 'border-red-500' : 'border-neutral-300'}`}
                          placeholder={t('enterEmail', locale)}
                        />
                        {errors.customerEmail && (
                          <p className="mt-1 text-sm text-red-600">{errors.customerEmail}</p>
                        )}
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                      <h3 className="text-lg font-medium text-neutral-800 mb-4">
                        {t('shippingAddress', locale)}
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <label htmlFor="shippingStreet" className="block text-sm font-medium text-neutral-700 mb-1">
                            {t('streetAddress', locale)}
                          </label>
                          <input
                            type="text"
                            id="shippingStreet"
                            name="shippingStreet"
                            value={formData.shippingStreet}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                              dir === 'rtl' ? 'text-right' : 'text-left'
                            } ${errors.shippingStreet ? 'border-red-500' : 'border-neutral-300'}`}
                            placeholder={t('enterStreetAddress', locale)}
                          />
                          {errors.shippingStreet && (
                            <p className="mt-1 text-sm text-red-600">{errors.shippingStreet}</p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="shippingCity" className="block text-sm font-medium text-neutral-700 mb-1">
                              {t('city', locale)}
                            </label>
                            <input
                              type="text"
                              id="shippingCity"
                              name="shippingCity"
                              value={formData.shippingCity}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                                dir === 'rtl' ? 'text-right' : 'text-left'
                              } ${errors.shippingCity ? 'border-red-500' : 'border-neutral-300'}`}
                              placeholder={t('enterCity', locale)}
                            />
                            {errors.shippingCity && (
                              <p className="mt-1 text-sm text-red-600">{errors.shippingCity}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="shippingProvince" className="block text-sm font-medium text-neutral-700 mb-1">
                              {t('province', locale)}
                            </label>
                            <input
                              type="text"
                              id="shippingProvince"
                              name="shippingProvince"
                              value={formData.shippingProvince}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                                dir === 'rtl' ? 'text-right' : 'text-left'
                              } ${errors.shippingProvince ? 'border-red-500' : 'border-neutral-300'}`}
                              placeholder={t('enterProvince', locale)}
                            />
                            {errors.shippingProvince && (
                              <p className="mt-1 text-sm text-red-600">{errors.shippingProvince}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="shippingPostalCode" className="block text-sm font-medium text-neutral-700 mb-1">
                              {t('postalCode', locale)}
                            </label>
                            <input
                              type="text"
                              id="shippingPostalCode"
                              name="shippingPostalCode"
                              value={formData.shippingPostalCode}
                              onChange={handleInputChange}
                              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                                dir === 'rtl' ? 'text-right' : 'text-left'
                              } ${errors.shippingPostalCode ? 'border-red-500' : 'border-neutral-300'}`}
                              placeholder={t('enterPostalCode', locale)}
                            />
                            {errors.shippingPostalCode && (
                              <p className="mt-1 text-sm text-red-600">{errors.shippingPostalCode}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label htmlFor="shippingCountry" className="block text-sm font-medium text-neutral-700 mb-1">
                            {t('country', locale)}
                          </label>
                          <select
                            id="shippingCountry"
                            name="shippingCountry"
                            value={formData.shippingCountry}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                              dir === 'rtl' ? 'text-right' : 'text-left'
                            }`}
                          >
                            <option value="Pakistan">Pakistan</option>
                            <option value="India">India</option>
                            <option value="Bangladesh">Bangladesh</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="United States">United States</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Special Instructions */}
                    <div>
                      <label htmlFor="notes" className="block text-sm font-medium text-neutral-700 mb-1">
                        {t('specialInstructions', locale)}
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        rows={3}
                        className={`w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 ${
                          dir === 'rtl' ? 'text-right' : 'text-left'
                        }`}
                        placeholder={t('specialInstructionsPlaceholder', locale)}
                      ></textarea>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <h3 className="text-lg font-medium text-neutral-800 mb-4">
                        {t('paymentMethod', locale)}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                          formData.paymentMethod === 'cash'
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-neutral-300 hover:border-neutral-400'
                        }`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="cash"
                            checked={formData.paymentMethod === 'cash'}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border mr-3 flex items-center justify-center ${
                              formData.paymentMethod === 'cash'
                                ? 'border-amber-600'
                                : 'border-neutral-400'
                            }`}>
                              {formData.paymentMethod === 'cash' && (
                                <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                              )}
                            </div>
                            <span className="font-medium">{t('cashOnDelivery', locale)}</span>
                          </div>
                        </label>

                        <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${
                          formData.paymentMethod === 'digital'
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-neutral-300 hover:border-neutral-400'
                        }`}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="digital"
                            checked={formData.paymentMethod === 'digital'}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <div className="flex items-center">
                            <div className={`w-5 h-5 rounded-full border mr-3 flex items-center justify-center ${
                              formData.paymentMethod === 'digital'
                                ? 'border-amber-600'
                                : 'border-neutral-400'
                            }`}>
                              {formData.paymentMethod === 'digital' && (
                                <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                              )}
                            </div>
                            <span className="font-medium">{t('digitalPayment', locale)}</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button
                        type="submit"
                        disabled={loading}
                        className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                          loading
                            ? 'bg-neutral-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white'
                        }`}
                      >
                        {loading ? t('processing', locale) : t('confirmOrder', locale)}
                      </button>

                      <button
                        type="button"
                        onClick={handleBargainRequest}
                        disabled={loading}
                        className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                          loading
                            ? 'bg-neutral-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white'
                        }`}
                      >
                        {loading ? t('processing', locale) : t('discussPrice', locale)}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;