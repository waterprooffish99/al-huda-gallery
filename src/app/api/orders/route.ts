import { NextRequest } from 'next/server';
import { get_order_service } from '@/backend/services/order_service';

export async function GET(request: NextRequest) {
  try {
    // In a real implementation, you would verify admin authentication here
    // For this example, we'll assume the request is authenticated

    // Get the order service instance
    const orderService = get_order_service();

    // Get all orders from the database
    // In a real implementation, you'd probably want to add pagination
    const orders = await orderService.get_all_orders();

    return new Response(JSON.stringify({
      success: true,
      orders: orders,
      count: orders.length
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch orders'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}

// Export a helper function to get orders by customer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customer_phone } = body;

    if (!customer_phone) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Customer phone is required'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    // Get the order service instance
    const orderService = get_order_service();

    // Get orders by customer phone
    const orders = await orderService.get_orders_by_customer(customer_phone);

    return new Response(JSON.stringify({
      success: true,
      orders: orders,
      count: orders.length
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to fetch customer orders'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}