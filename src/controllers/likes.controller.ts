import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import ProductLike from '../models/ProductLike';
import Product from '../models/Product';
import Category from '../models/Category';

export const likeProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { productId } = req.params;

    const product = await Product.findByPk(productId);
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    const existingLike = await ProductLike.findOne({
      where: { userId, productId },
    });

    if (existingLike) {
      res.status(400).json({ error: 'Product already liked' });
      return;
    }

    const like = await ProductLike.create({
      userId,
      productId: parseInt(productId),
    });

    res.status(201).json({
      message: 'Product liked successfully',
      like,
    });
  } catch (error) {
    console.error('Like product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const unlikeProduct = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const { productId } = req.params;

    const like = await ProductLike.findOne({
      where: { userId, productId },
    });

    if (!like) {
      res.status(404).json({ error: 'Like not found' });
      return;
    }

    await like.destroy();

    res.json({ message: 'Product unliked successfully' });
  } catch (error) {
    console.error('Unlike product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserLikes = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user!.id;

    const likes = await ProductLike.findAll({
      where: { userId },
      include: [
        {
          model: Product,
          as: 'product',
          include: [{ model: Category, as: 'category' }],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({ likes });
  } catch (error) {
    console.error('Get user likes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
