import { pgTable, serial, varchar, text, integer, numeric, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";

// Users jadvali
export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull(),
    password: varchar("password", { length: 255 }).notNull(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    refreshToken: text("refresh_token")
});

// Categories jadvali
export const categories = pgTable("categories", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description")
});

// Products jadvali
export const products = pgTable("products", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    details: jsonb("details").notNull(),
    price: numeric("price").notNull(),
    stock: integer("stock").notNull(),
    imageUrl: varchar("image_url", { length: 255 }),
    categoryId: integer("category_id").references(() => categories.id)
});

// Cart jadvali
export const carts = pgTable("carts", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => users.id)
});

// Cart Items jadvali
export const cartItems = pgTable("cart_items", {
    id: serial("id").primaryKey(),
    cartId: integer("cart_id").references(() => carts.id),
    productId: integer("product_id").references(() => products.id),
    quantity: integer("quantity").notNull()
});

// Orders jadvali
export const orders = pgTable("orders", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => users.id),
    total: numeric("total").notNull(),
    status: varchar("status", { length: 50 }).notNull(),
    createdAt: timestamp("created_at").defaultNow()
});

// Order Items jadvali
export const orderItems = pgTable("order_items", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").references(() => orders.id),
    productId: integer("product_id").references(() => products.id),
    quantity: integer("quantity").notNull(),
    price: numeric("price").notNull()
});

// Payment Info jadvali
export const paymentInfo = pgTable("payment_info", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").references(() => orders.id),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    companyName: varchar("company_name", { length: 255 }),
    streetAddress: varchar("street_address", { length: 255 }).notNull(),
    townCity: varchar("town_city", { length: 100 }).notNull(),
    phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
    emailAddress: varchar("email_address", { length: 255 }).notNull(),
    paymentMethod: varchar("payment_method", { length: 50 }).notNull()
});

// Product Likes jadvali
export const productLikes = pgTable("product_likes", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => users.id),
    productId: integer("product_id").references(() => products.id)
});
