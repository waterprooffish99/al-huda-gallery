'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/i18n';

const CheckoutSuccessPage = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const { locale } = useLocale();
  const [orderDetails, setOrderDetails] = useState<any>(null);

  useEffect(() => {
    // In a real implementation, we would fetch the order details from the API
    // For now, we'll simulate the order details
    if (orderId) {
      // Simulate fetching order details
      setOrderDetails({
        id: orderId,
        customerName: 'Customer Name',
        total: '15,000',
        status: 'confirmed',
        estimatedDelivery: '3-5 business days'
      });
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-neutral-800 mb-4">
            {t('orderConfirmed', locale)}
          </h1>

          <p className="text-lg text-neutral-600 mb-8">
            {t('orderConfirmationMessage', locale)}
          </p>

          {orderDetails && (
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6 text-left mb-8">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('orderDetails', locale)}
              </h2>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('orderId', locale)}:</span>
                  <span className="font-medium">#{orderDetails.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('customerName', locale)}:</span>
                  <span className="font-medium">{orderDetails.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('totalAmount', locale)}:</span>
                  <span className="font-medium">{orderDetails.total} PKR</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('status', locale)}:</span>
                  <span className="font-medium text-emerald-600 capitalize">{orderDetails.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('estimatedDelivery', locale)}:</span>
                  <span className="font-medium">{orderDetails.estimatedDelivery}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/collections"
              className="px-6 py-3 bg-brand-primary-600 text-white rounded-lg font-medium hover:bg-brand-primary-700 transition-colors"
            >
              {t('continueShopping', locale)}
            </a>
            <a
              href="/collections"
              className="px-6 py-3 bg-white border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
            >
              {t('browseMoreDresses', locale)}
            </a>
            <a
              href="/orders"
              className="px-6 py-3 bg-white border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-50 transition-colors"
            >
              {t('viewOrderHistory', locale)}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccessPage;