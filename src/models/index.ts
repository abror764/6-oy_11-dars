import User from './User';
import Category from './Category';
import Product from './Product';
import Cart from './Cart';
import CartItem from './CartItem';
import Order from './Order';
import OrderItem from './OrderItem';
import PaymentInfo from './PaymentInfo';
import ProductLike from './ProductLike';

User.hasOne(Cart, { foreignKey: 'userId', as: 'cart' });
Cart.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Cart.hasMany(CartItem, { foreignKey: 'cartId', as: 'items' });
CartItem.belongsTo(Cart, { foreignKey: 'cartId', as: 'cart' });

Product.hasMany(CartItem, { foreignKey: 'productId', as: 'cartItems' });
CartItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

Order.hasOne(PaymentInfo, { foreignKey: 'orderId', as: 'paymentInfo' });
PaymentInfo.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

User.hasMany(ProductLike, { foreignKey: 'userId', as: 'likes' });
ProductLike.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Product.hasMany(ProductLike, { foreignKey: 'productId', as: 'likes' });
ProductLike.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

export {
  User,
  Category,
  Product,
  Cart,
  CartItem,
  Order,
  OrderItem,
  PaymentInfo,
  ProductLike,
};
