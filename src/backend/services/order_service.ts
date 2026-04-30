// Stub implementation of order service for frontend build compatibility
// This is a minimal implementation to allow the frontend to build successfully

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
  total_amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface OrderService {
  get_all_orders(): Promise<Order[]>;
  get_orders_by_customer(customer_phone: string): Promise<Order[]>;
  create_order(orderData: Partial<Order>): Promise<Order>;
  update_order(id: string, orderData: Partial<Order>): Promise<Order>;
  delete_order(id: string): Promise<boolean>;
}

class MockOrderService implements OrderService {
  private orders: Order[] = [];

  constructor() {
    // Initialize with some mock data for demonstration
    this.orders = [
      {
        id: 'order-1',
        customer_name: 'John Doe',
        customer_phone: '+1234567890',
        items: [
          {
            id: 'item-1',
            name: 'Balochi Dress',
            quantity: 1,
            price: 99.99
          }
        ],
        total_amount: 99.99,
        status: 'delivered',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  }

  async get_all_orders(): Promise<Order[]> {
    return this.orders;
  }

  async get_orders_by_customer(customer_phone: string): Promise<Order[]> {
    return this.orders.filter(order => order.customer_phone === customer_phone);
  }

  async create_order(orderData: Partial<Order>): Promise<Order> {
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      customer_name: orderData.customer_name || '',
      customer_phone: orderData.customer_phone || '',
      items: orderData.items || [],
      total_amount: orderData.total_amount || 0,
      status: orderData.status || 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ...orderData
    };

    this.orders.push(newOrder);
    return newOrder;
  }

  async update_order(id: string, orderData: Partial<Order>): Promise<Order> {
    const index = this.orders.findIndex(order => order.id === id);
    if (index !== -1) {
      this.orders[index] = { ...this.orders[index], ...orderData, updated_at: new Date().toISOString() };
      return this.orders[index];
    }
    throw new Error(`Order with id ${id} not found`);
  }

  async delete_order(id: string): Promise<boolean> {
    const initialLength = this.orders.length;
    this.orders = this.orders.filter(order => order.id !== id);
    return this.orders.length < initialLength;
  }
}

let orderServiceInstance: OrderService | null = null;

export function get_order_service(): OrderService {
  if (!orderServiceInstance) {
    orderServiceInstance = new MockOrderService();
  }
  return orderServiceInstance;
}