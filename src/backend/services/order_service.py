"""
Order Service Module

Provides order management capabilities for the Al Huda Gallery application.
Handles order creation, retrieval, and status updates.
"""

import os
import json
from typing import Dict, Any, List, Optional
from datetime import datetime
import logging
from supabase import create_client, Client
from dotenv import load_dotenv

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load environment variables
load_dotenv()

class OrderService:
    """Service class for managing orders."""

    def __init__(self):
        """Initialize the order service with Supabase client."""
        supabase_url = os.getenv("SUPABASE_URL")
        supabase_key = os.getenv("SUPABASE_KEY")

        if not supabase_url or not supabase_key:
            logger.warning("Supabase URL and/or key not configured. Running in mock mode.")
            self.mock_mode = True
            return

        try:
            self.supabase: Client = create_client(supabase_url, supabase_key)
            self.mock_mode = False
            logger.info("Order service initialized successfully")
        except Exception as e:
            logger.error(f"Failed to initialize Supabase client: {str(e)}")
            logger.warning("Falling back to mock mode.")
            self.mock_mode = True

    def create_order(
        self,
        customer_name: str,
        customer_phone: str,
        customer_email: str,
        customer_language: str,
        shipping_address: Dict[str, str],
        order_items: List[Dict[str, Any]],
        subtotal: float,
        tax_amount: float,
        shipping_cost: float,
        total_price: float,
        currency: str = 'PKR',
        payment_method: str = 'cash',
        discount_amount: float = 0,
        discount_notes: str = '',
        status: str = 'pending',
        notes: str = '',
        constitution_validated: bool = True,
        escalation_requested: bool = False
    ) -> Dict[str, Any]:
        """
        Create a new order in the database.

        Args:
            customer_name: Name of the customer
            customer_phone: Phone number of the customer
            customer_email: Email of the customer
            customer_language: Preferred language of the customer
            shipping_address: Shipping address as a dictionary
            order_items: List of items in the order
            subtotal: Subtotal amount
            tax_amount: Tax amount
            shipping_cost: Shipping cost
            total_price: Total price
            currency: Currency code
            payment_method: Payment method used
            discount_amount: Discount amount applied
            discount_notes: Notes about the discount
            status: Initial status of the order
            notes: Additional notes about the order
            constitution_validated: Whether the order passed constitution check
            escalation_requested: Whether escalation is requested

        Returns:
            Dictionary containing the created order
        """
        if self.mock_mode:
            # In mock mode, return a simulated order
            order_id = f"mock_order_{int(datetime.now().timestamp())}"
            mock_order = {
                "id": order_id,
                "customer_name": customer_name,
                "customer_phone": customer_phone,
                "customer_email": customer_email,
                "customer_language": customer_language,
                "shipping_address": shipping_address,
                "order_items": order_items,
                "subtotal": subtotal,
                "tax_amount": tax_amount,
                "shipping_cost": shipping_cost,
                "total_price": total_price,
                "currency": currency,
                "payment_method": payment_method,
                "discount_amount": discount_amount,
                "discount_notes": discount_notes,
                "status": status,
                "payment_status": "pending" if payment_method == "cash" else "awaiting_payment",
                "constitution_validated": constitution_validated,
                "escalation_requested": escalation_requested,
                "notes": notes,
                "metadata": {"source": "web_checkout", "platform": "nextjs"},
                "created_at": datetime.now().isoformat(),
                "updated_at": datetime.now().isoformat()
            }
            logger.info(f"Order created successfully in mock mode: {order_id}")
            return mock_order

        try:
            # Prepare the order data
            order_data = {
                "customer_name": customer_name,
                "customer_phone": customer_phone,
                "customer_email": customer_email,
                "customer_language": customer_language,
                "shipping_address": json.dumps(shipping_address),
                "order_items": json.dumps(order_items),
                "subtotal": subtotal,
                "tax_amount": tax_amount,
                "shipping_cost": shipping_cost,
                "total_price": total_price,
                "currency": currency,
                "payment_method": payment_method,
                "discount_amount": discount_amount,
                "discount_notes": discount_notes,
                "status": status,
                "payment_status": "pending" if payment_method == "cash" else "awaiting_payment",
                "constitution_validated": constitution_validated,
                "escalation_requested": escalation_requested,
                "notes": notes,
                "metadata": json.dumps({"source": "web_checkout", "platform": "nextjs"})
            }

            # Insert the order into the database
            response = self.supabase.table("orders").insert(order_data).execute()

            if response.data:
                created_order = response.data[0]

                # Create order items if any
                for item in order_items:
                    order_item_data = {
                        "order_id": created_order["id"],
                        "dress_id": item.get("dress_id"),
                        "quantity": item.get("quantity", 1),
                        "unit_price": item.get("unit_price", 0),
                        "total_price": item.get("quantity", 1) * item.get("unit_price", 0),
                        "dress_snapshot": json.dumps(item.get("dress_snapshot", {})),
                        "status": "pending"
                    }

                    # Insert order item
                    self.supabase.table("order_items").insert(order_item_data).execute()

                logger.info(f"Order created successfully with ID: {created_order['id']}")
                return created_order
            else:
                logger.error("No data returned from order creation")
                raise Exception("Order creation failed")

        except Exception as e:
            logger.error(f"Error creating order: {str(e)}")
            raise

    def get_order_by_id(self, order_id: str) -> Optional[Dict[str, Any]]:
        """
        Get an order by its ID.

        Args:
            order_id: The ID of the order to retrieve

        Returns:
            Dictionary containing the order or None if not found
        """
        if self.mock_mode:
            # In mock mode, return a simulated order if it looks like a mock ID
            if order_id.startswith("mock_order_"):
                mock_order = {
                    "id": order_id,
                    "customer_name": "Mock Customer",
                    "customer_phone": "+923000000000",
                    "customer_email": "mock@example.com",
                    "customer_language": "en",
                    "shipping_address": {"street": "Mock Street", "city": "Karachi", "country": "Pakistan"},
                    "order_items": [{"dress_id": "mock_dress_1", "quantity": 1, "unit_price": 10000, "total_price": 10000}],
                    "subtotal": 10000,
                    "tax_amount": 0,
                    "shipping_cost": 0,
                    "total_price": 10000,
                    "currency": "PKR",
                    "payment_method": "cash",
                    "discount_amount": 0,
                    "discount_notes": "",
                    "status": "pending",
                    "payment_status": "pending",
                    "constitution_validated": True,
                    "escalation_requested": False,
                    "notes": "",
                    "metadata": {"source": "web_checkout", "platform": "nextjs"},
                    "created_at": datetime.now().isoformat(),
                    "updated_at": datetime.now().isoformat(),
                    "items": [{"dress_id": "mock_dress_1", "quantity": 1, "unit_price": 10000, "total_price": 10000, "status": "pending"}]
                }
                return mock_order
            return None

        try:
            response = self.supabase.table("orders").select("*").eq("id", order_id).execute()

            if response.data:
                order = response.data[0]
                # Fetch order items as well
                items_response = self.supabase.table("order_items").select("*").eq("order_id", order_id).execute()
                order["items"] = items_response.data if items_response.data else []
                return order
            else:
                logger.info(f"Order with ID {order_id} not found")
                return None

        except Exception as e:
            logger.error(f"Error retrieving order {order_id}: {str(e)}")
            return None

    def get_orders_by_customer(self, customer_phone: str) -> List[Dict[str, Any]]:
        """
        Get all orders for a specific customer.

        Args:
            customer_phone: The phone number of the customer

        Returns:
            List of dictionaries containing the customer's orders
        """
        try:
            response = self.supabase.table("orders").select("*").eq("customer_phone", customer_phone).order("created_at", desc=True).execute()

            orders = []
            for order in response.data if response.data else []:
                # Fetch order items for each order
                items_response = self.supabase.table("order_items").select("*").eq("order_id", order["id"]).execute()
                order["items"] = items_response.data if items_response.data else []
                orders.append(order)

            logger.info(f"Retrieved {len(orders)} orders for customer {customer_phone}")
            return orders

        except Exception as e:
            logger.error(f"Error retrieving orders for customer {customer_phone}: {str(e)}")
            return []

    def update_order_status(self, order_id: str, new_status: str) -> Optional[Dict[str, Any]]:
        """
        Update the status of an order.

        Args:
            order_id: The ID of the order to update
            new_status: The new status to set

        Returns:
            Dictionary containing the updated order or None if not found
        """
        if self.mock_mode:
            # In mock mode, simulate the update
            current_order = self.get_order_by_id(order_id)
            if not current_order:
                logger.warning(f"Order with ID {order_id} not found for status update in mock mode")
                return None

            current_status = current_order["status"]
            valid_transitions = {
                "pending": ["bargaining", "confirmed", "cancelled"],
                "bargaining": ["confirmed", "cancelled"],
                "confirmed": ["processing", "cancelled"],
                "processing": ["shipped"],
                "shipped": ["delivered"],
                "delivered": [],
                "cancelled": []
            }

            allowed_new_statuses = valid_transitions.get(current_status, [])

            if new_status not in allowed_new_statuses:
                logger.error(f"Invalid status transition from {current_status} to {new_status}")
                raise ValueError(f"Invalid status transition from {current_status} to {new_status}")

            # Simulate the update by modifying the current order
            updated_order = current_order.copy()
            updated_order["status"] = new_status
            updated_order["updated_at"] = datetime.now().isoformat()

            logger.info(f"Order {order_id} status updated to {new_status} in mock mode")
            return updated_order

        try:
            # Check if the status transition is valid
            valid_transitions = {
                "pending": ["bargaining", "confirmed", "cancelled"],
                "bargaining": ["confirmed", "cancelled"],
                "confirmed": ["processing", "cancelled"],
                "processing": ["shipped"],
                "shipped": ["delivered"],
                "delivered": [],
                "cancelled": []
            }

            # Get current order to check current status
            current_order = self.get_order_by_id(order_id)
            if not current_order:
                logger.warning(f"Order with ID {order_id} not found for status update")
                return None

            current_status = current_order["status"]
            allowed_new_statuses = valid_transitions.get(current_status, [])

            if new_status not in allowed_new_statuses:
                logger.error(f"Invalid status transition from {current_status} to {new_status}")
                raise ValueError(f"Invalid status transition from {current_status} to {new_status}")

            # Update the order status
            response = self.supabase.table("orders").update({
                "status": new_status,
                "updated_at": datetime.now().isoformat()
            }).eq("id", order_id).execute()

            if response.data:
                updated_order = response.data[0]
                logger.info(f"Order {order_id} status updated to {new_status}")
                return updated_order
            else:
                logger.warning(f"No order found with ID {order_id} for status update")
                return None

        except Exception as e:
            logger.error(f"Error updating order {order_id} status: {str(e)}")
            raise

    def update_order_payment_status(self, order_id: str, payment_status: str) -> Optional[Dict[str, Any]]:
        """
        Update the payment status of an order.

        Args:
            order_id: The ID of the order to update
            payment_status: The new payment status to set

        Returns:
            Dictionary containing the updated order or None if not found
        """
        if self.mock_mode:
            # In mock mode, simulate the payment status update
            current_order = self.get_order_by_id(order_id)
            if not current_order:
                logger.warning(f"Order with ID {order_id} not found for payment status update in mock mode")
                return None

            # Simulate the update by modifying the current order
            updated_order = current_order.copy()
            updated_order["payment_status"] = payment_status
            updated_order["updated_at"] = datetime.now().isoformat()

            logger.info(f"Order {order_id} payment status updated to {payment_status} in mock mode")
            return updated_order

        try:
            response = self.supabase.table("orders").update({
                "payment_status": payment_status,
                "updated_at": datetime.now().isoformat()
            }).eq("id", order_id).execute()

            if response.data:
                updated_order = response.data[0]
                logger.info(f"Order {order_id} payment status updated to {payment_status}")
                return updated_order
            else:
                logger.warning(f"No order found with ID {order_id} for payment status update")
                return None

        except Exception as e:
            logger.error(f"Error updating order {order_id} payment status: {str(e)}")
            raise

    def get_all_orders(self) -> List[Dict[str, Any]]:
        """
        Get all orders from the database.

        Returns:
            List of dictionaries containing all orders
        """
        try:
            response = self.supabase.table("orders").select("*").order("created_at", desc=True).execute()

            orders = []
            for order in response.data if response.data else []:
                # Fetch order items for each order
                items_response = self.supabase.table("order_items").select("*").eq("order_id", order["id"]).execute()
                order["items"] = items_response.data if items_response.data else []
                orders.append(order)

            logger.info(f"Retrieved {len(orders)} orders from database")
            return orders

        except Exception as e:
            logger.error(f"Error retrieving all orders: {str(e)}")
            raise

    def get_orders_by_customer(self, customer_phone: str) -> List[Dict[str, Any]]:
        """
        Get all orders for a specific customer.

        Args:
            customer_phone: The phone number of the customer

        Returns:
            List of dictionaries containing the customer's orders
        """
        if self.mock_mode:
            # In mock mode, return a simulated list of orders
            mock_orders = []
            if customer_phone:
                mock_order = {
                    "id": f"mock_order_{int(datetime.now().timestamp())}",
                    "customer_name": "Mock Customer",
                    "customer_phone": customer_phone,
                    "customer_email": "mock@example.com",
                    "customer_language": "en",
                    "shipping_address": {"street": "Mock Street", "city": "Karachi", "country": "Pakistan"},
                    "order_items": [{"dress_id": "mock_dress_1", "quantity": 1, "unit_price": 10000, "total_price": 10000}],
                    "subtotal": 10000,
                    "tax_amount": 0,
                    "shipping_cost": 0,
                    "total_price": 10000,
                    "currency": "PKR",
                    "payment_method": "cash",
                    "discount_amount": 0,
                    "discount_notes": "",
                    "status": "pending",
                    "payment_status": "pending",
                    "constitution_validated": True,
                    "escalation_requested": False,
                    "notes": "",
                    "metadata": {"source": "web_checkout", "platform": "nextjs"},
                    "created_at": datetime.now().isoformat(),
                    "updated_at": datetime.now().isoformat(),
                    "items": [{"dress_id": "mock_dress_1", "quantity": 1, "unit_price": 10000, "total_price": 10000, "status": "pending"}]
                }
                mock_orders.append(mock_order)

            logger.info(f"Retrieved {len(mock_orders)} orders for customer {customer_phone} in mock mode")
            return mock_orders

        try:
            response = self.supabase.table("orders").select("*").eq("customer_phone", customer_phone).order("created_at", desc=True).execute()

            orders = []
            for order in response.data if response.data else []:
                # Fetch order items for each order
                items_response = self.supabase.table("order_items").select("*").eq("order_id", order["id"]).execute()
                order["items"] = items_response.data if items_response.data else []
                orders.append(order)

            logger.info(f"Retrieved {len(orders)} orders for customer {customer_phone}")
            return orders

        except Exception as e:
            logger.error(f"Error retrieving orders for customer {customer_phone}: {str(e)}")
            raise


# Global instance of the service - defer initialization to avoid startup failures
def _initialize_order_service():
    try:
        return OrderService()
    except ValueError:
        # Handle the case where Supabase credentials are not provided
        logger.warning("Supabase URL and/or key not configured. Running in mock mode.")
        # Create an instance manually with mock_mode enabled
        service = OrderService.__new__(OrderService)
        service.mock_mode = True
        service.supabase = None
        return service

order_service = _initialize_order_service()

def get_order_service() -> OrderService:
    """Get the global order service instance."""
    return order_service