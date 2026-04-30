"""
Order API Routes

Provides REST endpoints for the order management functionality in the Al Huda Gallery application.
"""

from fastapi import APIRouter, HTTPException, Depends
from typing import Dict, Any, List
import logging
import uuid
from datetime import datetime

from src.backend.services.order_service import get_order_service, OrderService
from src.backend.skills.bargain_skill import get_bargain_skill, BargainDetectionSkill
from src.backend.services.handover_service import get_handover_service, HandoverService

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create router
router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("/")
async def create_order(
    order_data: Dict,
    order_service: OrderService = Depends(get_order_service),
    bargain_skill: BargainDetectionSkill = Depends(get_bargain_skill),
    handover_service: HandoverService = Depends(get_handover_service)
) -> Dict[str, Any]:
    """
    Create a new order.

    Args:
        order_data: Order information including customer details, items, and shipping info

    Returns:
        Dictionary containing the created order information
    """
    try:
        logger.info(f"Creating new order for customer: {order_data.get('customer_name')}")

        # Extract required fields
        customer_name = order_data.get('customer_name')
        customer_phone = order_data.get('customer_phone')
        shipping_address = order_data.get('shipping_address')
        order_items = order_data.get('order_items')
        subtotal = order_data.get('subtotal')
        tax_amount = order_data.get('tax_amount')
        shipping_cost = order_data.get('shipping_cost')
        total_price = order_data.get('total_price')
        payment_method = order_data.get('payment_method', 'cash')
        notes = order_data.get('notes', '')
        escalation_requested = order_data.get('escalation_requested', False)
        status = order_data.get('status', 'pending')
        customer_language = order_data.get('customer_language', 'en')

        # Validate required fields
        if not customer_name or not customer_phone or not shipping_address or not order_items:
            raise HTTPException(status_code=400, detail="Missing required order fields")

        if not subtotal or not tax_amount or not shipping_cost or not total_price:
            raise HTTPException(status_code=400, detail="Missing required pricing information")

        # Check if this is an escalation request (bargain mode)
        if escalation_requested or status == 'bargaining':
            # Generate handover packet for owner
            if order_items and len(order_items) > 0:
                # Take the first item for the handover packet
                first_item = order_items[0]

                # Extract dress details for the handover packet
                dress_title = first_item.get('dress_snapshot', {}).get('title', {}).get(customer_language, 'Untitled Dress')
                dress_image = first_item.get('dress_snapshot', {}).get('images', [None])[0] if first_item.get('dress_snapshot', {}).get('images') else None

                if dress_image:
                    # Create handover packet
                    handover_packet = handover_service.generate_handover_packet(
                        customer_name=customer_name,
                        customer_phone=customer_phone,
                        customer_language=customer_language,
                        original_message=notes or "Customer requested price discussion",
                        detected_keywords=["bargain", "negotiate", "discount"] if escalation_requested else [],
                        bargain_confidence=0.9 if escalation_requested else 0.0,
                        dress_image_url=dress_image,
                        dress_title=dress_title,
                        order_id=None,  # Will be set after order creation
                        dress_id=first_item.get('dress_id')
                    )

                    logger.info(f"Generated handover packet for order escalation: {handover_packet.get('packet_id')}")

                    # In a real implementation, we would send this to the owner via WhatsApp
                    # For now, we'll just log it
                    logger.info(f"Handover packet would be sent to owner: {handover_packet}")

        # Create the order in the database
        created_order = order_service.create_order(
            customer_name=customer_name,
            customer_phone=customer_phone,
            customer_email=order_data.get('customer_email', ''),
            customer_language=customer_language,
            shipping_address=shipping_address,
            order_items=order_items,
            subtotal=subtotal,
            tax_amount=tax_amount,
            shipping_cost=shipping_cost,
            total_price=total_price,
            currency=order_data.get('currency', 'PKR'),
            payment_method=payment_method,
            discount_amount=order_data.get('discount_amount', 0),
            discount_notes=order_data.get('discount_notes', ''),
            status=status,
            notes=notes,
            constitution_validated=True,  # Assuming validation happened before this point
            escalation_requested=escalation_requested
        )

        logger.info(f"Order created successfully with ID: {created_order['id']}")

        return {
            "success": True,
            "orderId": created_order['id'],
            "order": created_order
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating order: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error creating order: {str(e)}")


@router.get("/{order_id}")
async def get_order(
    order_id: str,
    order_service: OrderService = Depends(get_order_service)
) -> Dict[str, Any]:
    """
    Get a specific order by ID.

    Args:
        order_id: The ID of the order to retrieve
        order_service: The order service instance

    Returns:
        Dictionary containing the order information
    """
    try:
        logger.info(f"Retrieving order: {order_id}")

        order = order_service.get_order_by_id(order_id)

        if not order:
            raise HTTPException(status_code=404, detail="Order not found")

        return {
            "success": True,
            "order": order
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving order: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error retrieving order: {str(e)}")


@router.get("/customer/{customer_phone}")
async def get_orders_by_customer(
    customer_phone: str,
    order_service: OrderService = Depends(get_order_service)
) -> Dict[str, Any]:
    """
    Get all orders for a specific customer.

    Args:
        customer_phone: The phone number of the customer
        order_service: The order service instance

    Returns:
        Dictionary containing the customer's orders
    """
    try:
        logger.info(f"Retrieving orders for customer: {customer_phone}")

        orders = order_service.get_orders_by_customer(customer_phone)

        return {
            "success": True,
            "orders": orders,
            "count": len(orders)
        }

    except Exception as e:
        logger.error(f"Error retrieving orders for customer: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error retrieving orders: {str(e)}")


@router.put("/{order_id}/status")
async def update_order_status(
    order_id: str,
    status: str,
    order_service: OrderService = Depends(get_order_service)
) -> Dict[str, Any]:
    """
    Update the status of an order.

    Args:
        order_id: The ID of the order to update
        status: The new status for the order
        order_service: The order service instance

    Returns:
        Dictionary containing the updated order information
    """
    try:
        logger.info(f"Updating order {order_id} status to: {status}")

        updated_order = order_service.update_order_status(order_id, status)

        if not updated_order:
            raise HTTPException(status_code=404, detail="Order not found")

        return {
            "success": True,
            "order": updated_order
        }

    except Exception as e:
        logger.error(f"Error updating order status: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error updating order status: {str(e)}")


@router.put("/{order_id}/status")
async def update_order_status(
    order_id: str,
    status_update: Dict[str, str],
    order_service: OrderService = Depends(get_order_service)
) -> Dict[str, Any]:
    """
    Update the status of an order.

    Args:
        order_id: The ID of the order to update
        status_update: Dictionary containing the new status
        order_service: The order service instance

    Returns:
        Dictionary containing the updated order information
    """
    try:
        new_status = status_update.get('status')
        if not new_status:
            raise HTTPException(status_code=400, detail="Status is required")

        logger.info(f"Updating order {order_id} status to: {new_status}")

        updated_order = order_service.update_order_status(order_id, new_status)

        if not updated_order:
            raise HTTPException(status_code=404, detail="Order not found")

        return {
            "success": True,
            "order": updated_order
        }

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating order status: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error updating order status: {str(e)}")