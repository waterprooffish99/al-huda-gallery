'use client';

import { useState, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/i18n';
import { Dress } from '@/types/dress';
import { getOptimizedImage } from '@/lib/cloudinary';

// Define the order type
interface OrderItem {
  id: string;
  dress_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  dress_snapshot: {
    title: Record<string, string>;
    category: string;
    colors: string[];
    images: string[];
    demand_score: number;
  };
  status: string;
}

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_language: string;
  shipping_address: {
    street: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
  };
  order_items: OrderItem[];
  subtotal: number;
  tax_amount: number;
  shipping_cost: number;
  total_price: number;
  currency: string;
  status: string;
  payment_method: string;
  payment_status: string;
  constitution_validated: boolean;
  escalation_requested: boolean;
  notes: string;
  created_at: string;
  updated_at: string;
}

const OrdersPage = () => {
  const { locale, dir } = useLocale();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  // Simple authentication (in a real app, use proper authentication)
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in a real app, use secure authentication)
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === 'admin123') {
      setAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  // Fetch orders from the API
  useEffect(() => {
    if (!authenticated) return;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/orders');

        if (!response.ok) {
          throw new Error('Failed to fetch orders');
        }

        const data = await response.json();
        setOrders(data.orders || []);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [authenticated]);

  // Handle opening WhatsApp for bargaining
  const handleOpenWhatsApp = (order: Order) => {
    // Construct the message based on the customer's language
    let message = '';

    switch (order.customer_language) {
      case 'ur':
        message = `السلام علیکم، میں السعد گیلری کا سلمان ہوں، آپ کی دلچسپی کے بارے میں...`;
        break;
      case 'ar':
        message = `السلام عليكم، أنا سلمان من معرض الحدی گیلری بخصوص بطلبك...`;
        break;
      case 'fa':
        message = `سلام، من سلمان از گالری الحدی گیلری هستم در مورد علاقه شما...`;
        break;
      default:
        message = `Assalamu Alaikum, I am Salman from Al Huda Gallery regarding your interest in...`;
    }

    // Add order details to the message
    const orderDetails = order.order_items.map(item =>
      `- ${item.dress_snapshot.title[order.customer_language] || item.dress_snapshot.title['en']} (Qty: ${item.quantity})`
    ).join('\n');

    message += `\n\nOrder Details:\n${orderDetails}\n\nTotal: ${order.total_price} ${order.currency}`;

    // Create WhatsApp deep link
    const phoneNumber = order.customer_phone.replace('+', '').replace(/\s+/g, '');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  };

  // Handle updating order status
  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        // Update the order in the local state
        setOrders(orders.map(order =>
          order.id === orderId ? { ...order, status: newStatus } : order
        ));

        // Update selected order if it's the one being changed
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      } else {
        throw new Error('Failed to update status');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  // Render login form if not authenticated
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold text-center text-neutral-800 mb-6">
            Admin Login
          </h1>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-600 to-emerald-700 text-white font-semibold rounded-lg hover:from-amber-700 hover:to-emerald-800 transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Render orders list if no order is selected
  if (!selectedOrder) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-neutral-800">
              {t('ordersManagement', locale)}
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-neutral-600">
                {orders.length} {t('orders', locale)}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-neutral-200">
                  <thead className="bg-neutral-50">
                    <tr>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('customer', locale)}
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('items', locale)}
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('total', locale)}
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('status', locale)}
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('date', locale)}
                      </th>
                      <th scope="col" className={`px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {t('actions', locale)}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-neutral-200">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-neutral-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-neutral-900">
                            {order.customer_name}
                          </div>
                          <div className="text-sm text-neutral-500">
                            {order.customer_phone}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            {order.order_items.slice(0, 3).map((item, index) => (
                              <div key={item.id} className={`mr-2 ${index < 2 ? '-ml-2' : ''}`}>
                                <img
                                  src={getOptimizedImage(item.dress_snapshot.images[0] || '/images/default-dress.jpg', 'thumbnail')}
                                  alt={item.dress_snapshot.title[locale]}
                                  className="w-10 h-12 object-cover rounded border border-neutral-200"
                                />
                              </div>
                            ))}
                            {order.order_items.length > 3 && (
                              <div className="text-xs text-neutral-500 ml-2">
                                +{order.order_items.length - 3} more
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                          {order.total_price.toLocaleString()} {order.currency}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            order.status === 'bargaining' ? 'bg-orange-100 text-orange-800' :
                            order.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                            order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                            order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-500">
                          {new Date(order.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="text-amber-600 hover:text-amber-900 mr-4"
                          >
                            {t('viewDetails', locale)}
                          </button>
                          {order.escalation_requested && (
                            <button
                              onClick={() => handleOpenWhatsApp(order)}
                              className="text-green-600 hover:text-green-900"
                            >
                              WhatsApp
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Render order details view
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setSelectedOrder(null)}
            className="flex items-center text-amber-600 hover:text-amber-700"
          >
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t('backToList', locale)}
          </button>
          <h1 className="text-2xl font-bold text-neutral-800">
            {t('orderDetailsAdmin', locale)} #{selectedOrder.id.substring(0, 8)}
          </h1>
          <div></div> {/* Spacer for alignment */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('customerInformation', locale)}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-neutral-600">{t('customerNameAdmin', locale)}</p>
                  <p className="font-medium">{selectedOrder.customer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600">{t('customerPhoneAdmin', locale)}</p>
                  <p className="font-medium">{selectedOrder.customer_phone}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600">{t('customerLanguage', locale)}</p>
                  <p className="font-medium">{selectedOrder.customer_language.toUpperCase()}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-600">{t('paymentMethod', locale)}</p>
                  <p className="font-medium">{selectedOrder.payment_method}</p>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('shippingAddress', locale)}
              </h2>
              <address className="not-italic text-neutral-700">
                <p>{selectedOrder.shipping_address.street}</p>
                <p>{selectedOrder.shipping_address.city}, {selectedOrder.shipping_address.province}</p>
                <p>{selectedOrder.shipping_address.postal_code}, {selectedOrder.shipping_address.country}</p>
              </address>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('orderItems', locale)}
              </h2>
              <div className="space-y-4">
                {selectedOrder.order_items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-neutral-100">
                    {/* Dress Image - Maintaining 3:4 ratio */}
                    <div className="w-16 h-20 flex-shrink-0">
                      <img
                        src={getOptimizedImage(item.dress_snapshot.images[0] || '/images/default-dress.jpg', 'thumbnail')}
                        alt={item.dress_snapshot.title[locale]}
                        className="w-full h-full object-cover rounded-md"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-neutral-800">
                        {item.dress_snapshot.title[locale]}
                      </h3>
                      <p className="text-sm text-neutral-500">
                        {t('quantity', locale)}: {item.quantity}
                      </p>
                      <p className="text-sm font-medium text-brand-primary-700">
                        {(item.unit_price * item.quantity).toLocaleString()} {selectedOrder.currency}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Notes */}
            {selectedOrder.notes && (
              <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
                <h2 className="text-xl font-bold text-neutral-800 mb-4">
                  {t('customerNotes', locale)}
                </h2>
                <p className="text-neutral-700 whitespace-pre-wrap">{selectedOrder.notes}</p>
              </div>
            )}
          </div>

          {/* Order Actions */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('orderSummaryAdmin', locale)}
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('subtotal', locale)}</span>
                  <span className="font-medium">{selectedOrder.subtotal.toLocaleString()} {selectedOrder.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('tax', locale)}</span>
                  <span className="font-medium">{selectedOrder.tax_amount.toLocaleString()} {selectedOrder.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">{t('shipping', locale)}</span>
                  <span className="font-medium">{selectedOrder.shipping_cost.toLocaleString()} {selectedOrder.currency}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200">
                  <span className="text-lg font-bold text-neutral-800">{t('total', locale)}</span>
                  <span className="text-lg font-bold text-neutral-800">{selectedOrder.total_price.toLocaleString()} {selectedOrder.currency}</span>
                </div>
              </div>
            </div>

            {/* Status Management */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('orderStatusAdmin', locale)}
              </h2>

              <div className="mb-4">
                <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${
                  selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  selectedOrder.status === 'bargaining' ? 'bg-orange-100 text-orange-800' :
                  selectedOrder.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  selectedOrder.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                  selectedOrder.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' :
                  selectedOrder.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleUpdateStatus(selectedOrder.id, status)}
                    disabled={selectedOrder.status === status}
                    className={`px-3 py-2 text-sm rounded-md font-medium ${
                      selectedOrder.status === status
                        ? 'bg-neutral-100 text-neutral-500 cursor-not-allowed'
                        : status === 'confirmed'
                          ? 'bg-green-100 text-green-800 hover:bg-green-200'
                          : status === 'cancelled'
                            ? 'bg-red-100 text-red-800 hover:bg-red-200'
                            : 'bg-neutral-100 text-neutral-800 hover:bg-neutral-200'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-800 mb-4">
                {t('communication', locale)}
              </h2>

              <button
                onClick={() => handleOpenWhatsApp(selectedOrder)}
                className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.087 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.158 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.892-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {t('openWhatsAppToBargain', locale)}
              </button>
            </div>

            {/* Escalation Info */}
            {selectedOrder.escalation_requested && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
                <h2 className="text-xl font-bold text-orange-800 mb-4">
                  {t('escalationInfo', locale)}
                </h2>
                <p className="text-orange-700">
                  {t('bargainRequestDetected', locale)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;