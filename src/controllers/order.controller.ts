import { Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import sequelize from '../config/database';
import Order from '../models/Order';
import OrderItem from '../models/OrderItem';
import PaymentInfo from '../models/PaymentInfo';
import Cart from '../models/Cart';
import CartItem from '../models/CartItem';
import Product from '../models/Product';

export const createOrder = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  const transaction = await sequelize.transaction();

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      await transaction.rollback();
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const userId = req.user!.id;
    const { paymentInfo } = req.body;

    const cart = await Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
      ],
    });

    const cartItems = (cart as any)?.items as CartItem[] | undefined;

    if (!cart || !cartItems || cartItems.length === 0) {
      await transaction.rollback();
      res.status(400).json({ error: 'Cart is empty' });
      return;
    }

    let totalAmount = 0;
    const orderItemsData: Array<{
      productId: number;
      quantity: number;
      price: number;
    }> = [];

    for (const item of cartItems) {
      const product = (item as any).product as Product;

      if (product.stock < item.quantity) {
        await transaction.rollback();
        res.status(400).json({
          error: `Insufficient stock for product: ${product.name}`,
        });
        return;
      }

      const itemTotal = parseFloat(product.price.toString()) * item.quantity;
      totalAmount += itemTotal;

      orderItemsData.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });

      product.stock -= item.quantity;
      await product.save({ transaction });
    }

    const order = await Order.create(
      {
        userId,
        totalAmount,
        status: 'pending',
      },
      { transaction }
    );

    for (const itemData of orderItemsData) {
      await OrderItem.create(
        {
          orderId: order.id,
          ...itemData,
        },
        { transaction }
      );
    }

    await PaymentInfo.create(
      {
        orderId: order.id,
        ...paymentInfo,
      },
      { transaction }
    );

    await CartItem.destroy({ where: { cartId: cart.id }, transaction });

    await transaction.commit();

    const createdOrder = await Order.findByPk(order.id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: PaymentInfo, as: 'paymentInfo' },
      ],
    });

    res.status(201).json({
      message: 'Order created successfully',
      order: createdOrder,
    });
  } catch (error) {
    await transaction.rollback();
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserOrders = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const orders = await Order.findAll({
      where: { userId },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: PaymentInfo, as: 'paymentInfo' },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({ orders });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getOrderById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const order = await Order.findOne({
      where: { id, userId },
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [{ model: Product, as: 'product' }],
        },
        { model: PaymentInfo, as: 'paymentInfo' },
      ],
    });

    if (!order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    res.json({ order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
