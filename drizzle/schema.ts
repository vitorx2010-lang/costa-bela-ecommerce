import {
  int,
  varchar,
  text,
  timestamp,
  mysqlEnum,
  decimal,
  boolean,
  mysqlTable,
  index,
  uniqueIndex,
  json,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow and user profiles.
 */
export const users = mysqlTable(
  "users",
  {
    id: int("id").autoincrement().primaryKey(),
    openId: varchar("openId", { length: 64 }).notNull().unique(),
    name: text("name"),
    email: varchar("email", { length: 320 }).unique(),
    phone: varchar("phone", { length: 20 }),
    loginMethod: varchar("loginMethod", { length: 64 }),
    role: mysqlEnum("role", ["user", "admin", "manager", "support"]).default("user").notNull(),
    themePreference: mysqlEnum("themePreference", ["light", "dark", "system"]).default("system"),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
  },
  (table) => ({
    emailIdx: index("email_idx").on(table.email),
    roleIdx: index("role_idx").on(table.role),
  })
);

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Products table with variants support
 */
export const products = mysqlTable(
  "products",
  {
    id: int("id").autoincrement().primaryKey(),
    sku: varchar("sku", { length: 50 }).notNull().unique(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    category: varchar("category", { length: 100 }).notNull(),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    costPrice: decimal("costPrice", { precision: 10, scale: 2 }),
    weight: decimal("weight", { precision: 8, scale: 2 }),
    dimensions: varchar("dimensions", { length: 100 }),
    stock: int("stock").default(0).notNull(),
    isPublished: boolean("isPublished").default(false).notNull(),
    isFeatured: boolean("isFeatured").default(false).notNull(),
    images: json("images").$type<string[]>(),
    tags: json("tags").$type<string[]>(),
    collections: json("collections").$type<string[]>(),
    volumePricing: json("volumePricing").$type<Array<{ quantity: number; price: string }>>(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    skuIdx: uniqueIndex("sku_idx").on(table.sku),
    categoryIdx: index("category_idx").on(table.category),
    publishedIdx: index("published_idx").on(table.isPublished),
  })
);

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

/**
 * Product variants (color, size combinations)
 */
export const productVariants = mysqlTable(
  "product_variants",
  {
    id: int("id").autoincrement().primaryKey(),
    productId: int("productId").notNull(),
    color: varchar("color", { length: 50 }),
    size: varchar("size", { length: 50 }),
    stock: int("stock").default(0).notNull(),
    price: decimal("price", { precision: 10, scale: 2 }),
    images: json("images").$type<string[]>(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    productIdIdx: index("productId_idx").on(table.productId),
  })
);

export type ProductVariant = typeof productVariants.$inferSelect;
export type InsertProductVariant = typeof productVariants.$inferInsert;

/**
 * Shopping cart items
 */
export const cartItems = mysqlTable(
  "cart_items",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    productId: int("productId").notNull(),
    variantId: int("variantId"),
    quantity: int("quantity").default(1).notNull(),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("userId_idx").on(table.userId),
    productIdIdx: index("productId_idx").on(table.productId),
  })
);

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = typeof cartItems.$inferInsert;

/**
 * Orders
 */
export const orders = mysqlTable(
  "orders",
  {
    id: int("id").autoincrement().primaryKey(),
    orderNumber: varchar("orderNumber", { length: 50 }).notNull().unique(),
    userId: int("userId").notNull(),
    status: mysqlEnum("status", [
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
      "refunded",
    ])
      .default("pending")
      .notNull(),
    subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
    shippingCost: decimal("shippingCost", { precision: 10, scale: 2 }).default("0"),
    discount: decimal("discount", { precision: 10, scale: 2 }).default("0"),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
    paymentMethod: varchar("paymentMethod", { length: 50 }),
    paymentStatus: mysqlEnum("paymentStatus", ["pending", "completed", "failed", "refunded"])
      .default("pending")
      .notNull(),
    shippingAddress: json("shippingAddress").$type<Record<string, any>>(),
    billingAddress: json("billingAddress").$type<Record<string, any>>(),
    items: json("items").$type<Array<{ productId: number; quantity: number; price: string }>>(),
    trackingCode: varchar("trackingCode", { length: 100 }),
    notes: text("notes"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("userId_idx").on(table.userId),
    statusIdx: index("status_idx").on(table.status),
    orderNumberIdx: uniqueIndex("orderNumber_idx").on(table.orderNumber),
  })
);

export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;

/**
 * Promotions and discounts
 */
export const promotions = mysqlTable(
  "promotions",
  {
    id: int("id").autoincrement().primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    type: mysqlEnum("type", [
      "percentage",
      "fixed_amount",
      "free_shipping",
      "buy_x_get_y",
      "flash_sale",
    ]).notNull(),
    value: decimal("value", { precision: 10, scale: 2 }).notNull(),
    startDate: timestamp("startDate").notNull(),
    endDate: timestamp("endDate").notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    targetAudience: mysqlEnum("targetAudience", ["all", "logged_only", "first_time_buyers"])
      .default("all")
      .notNull(),
    segments: json("segments").$type<string[]>(),
    applicableProducts: json("applicableProducts").$type<number[]>(),
    applicableCategories: json("applicableCategories").$type<string[]>(),
    priority: int("priority").default(0).notNull(),
    isCombinable: boolean("isCombinable").default(false).notNull(),
    maxUsage: int("maxUsage"),
    usageCount: int("usageCount").default(0).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    activeIdx: index("active_idx").on(table.isActive),
    startDateIdx: index("startDate_idx").on(table.startDate),
  })
);

export type Promotion = typeof promotions.$inferSelect;
export type InsertPromotion = typeof promotions.$inferInsert;

/**
 * Coupons
 */
export const coupons = mysqlTable(
  "coupons",
  {
    id: int("id").autoincrement().primaryKey(),
    code: varchar("code", { length: 50 }).notNull().unique(),
    promotionId: int("promotionId"),
    discountType: mysqlEnum("discountType", ["percentage", "fixed_amount"]).notNull(),
    discountValue: decimal("discountValue", { precision: 10, scale: 2 }).notNull(),
    minPurchaseAmount: decimal("minPurchaseAmount", { precision: 10, scale: 2 }),
    maxUsage: int("maxUsage"),
    usageCount: int("usageCount").default(0).notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    startDate: timestamp("startDate").notNull(),
    endDate: timestamp("endDate").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    codeIdx: uniqueIndex("code_idx").on(table.code),
    activeIdx: index("active_idx").on(table.isActive),
  })
);

export type Coupon = typeof coupons.$inferSelect;
export type InsertCoupon = typeof coupons.$inferInsert;

/**
 * Hero carousel slides
 */
export const heroSlides = mysqlTable(
  "hero_slides",
  {
    id: int("id").autoincrement().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    subtitle: text("subtitle"),
    imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
    ctaText: varchar("ctaText", { length: 100 }),
    ctaUrl: varchar("ctaUrl", { length: 500 }),
    ctaSecondaryText: varchar("ctaSecondaryText", { length: 100 }),
    ctaSecondaryUrl: varchar("ctaSecondaryUrl", { length: 500 }),
    priority: int("priority").default(0).notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    startDate: timestamp("startDate"),
    endDate: timestamp("endDate"),
    targetSegments: json("targetSegments").$type<string[]>(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    activeIdx: index("active_idx").on(table.isActive),
    priorityIdx: index("priority_idx").on(table.priority),
  })
);

export type HeroSlide = typeof heroSlides.$inferSelect;
export type InsertHeroSlide = typeof heroSlides.$inferInsert;

/**
 * Site settings and configuration
 */
export const siteSettings = mysqlTable("site_settings", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(),
  value: text("value").notNull(),
  type: mysqlEnum("type", ["string", "number", "boolean", "json"]).default("string").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteSetting = typeof siteSettings.$inferSelect;
export type InsertSiteSetting = typeof siteSettings.$inferInsert;

/**
 * Promo banner configuration
 */
export const promoBanners = mysqlTable(
  "promo_banners",
  {
    id: int("id").autoincrement().primaryKey(),
    text: varchar("text", { length: 500 }).notNull(),
    backgroundColor: varchar("backgroundColor", { length: 50 }).default("#FF7F50"),
    textColor: varchar("textColor", { length: 50 }).default("#FFFFFF"),
    ctaText: varchar("ctaText", { length: 100 }),
    ctaUrl: varchar("ctaUrl", { length: 500 }),
    isActive: boolean("isActive").default(true).notNull(),
    startDate: timestamp("startDate").notNull(),
    endDate: timestamp("endDate").notNull(),
    targetAudience: mysqlEnum("targetAudience", ["all", "logged_only"]).default("all").notNull(),
    dismissiblePerUser: boolean("dismissiblePerUser").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    activeIdx: index("active_idx").on(table.isActive),
  })
);

export type PromoBanner = typeof promoBanners.$inferSelect;
export type InsertPromoBanner = typeof promoBanners.$inferInsert;

/**
 * Static pages (About, FAQ, Policies)
 */
export const staticPages = mysqlTable(
  "static_pages",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 100 }).notNull().unique(),
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content").notNull(),
    isPublished: boolean("isPublished").default(false).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    slugIdx: uniqueIndex("slug_idx").on(table.slug),
  })
);

export type StaticPage = typeof staticPages.$inferSelect;
export type InsertStaticPage = typeof staticPages.$inferInsert;

/**
 * Wishlist items
 */
export const wishlistItems = mysqlTable(
  "wishlist_items",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    productId: int("productId").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("userId_idx").on(table.userId),
    productIdIdx: index("productId_idx").on(table.productId),
  })
);

export type WishlistItem = typeof wishlistItems.$inferSelect;
export type InsertWishlistItem = typeof wishlistItems.$inferInsert;

/**
 * Product reviews
 */
export const reviews = mysqlTable(
  "reviews",
  {
    id: int("id").autoincrement().primaryKey(),
    productId: int("productId").notNull(),
    userId: int("userId").notNull(),
    rating: int("rating").notNull(),
    title: varchar("title", { length: 255 }),
    comment: text("comment"),
    isApproved: boolean("isApproved").default(false).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  (table) => ({
    productIdIdx: index("productId_idx").on(table.productId),
    userIdIdx: index("userId_idx").on(table.userId),
  })
);

export type Review = typeof reviews.$inferSelect;
export type InsertReview = typeof reviews.$inferInsert;

/**
 * Audit logs for admin actions
 */
export const auditLogs = mysqlTable(
  "audit_logs",
  {
    id: int("id").autoincrement().primaryKey(),
    userId: int("userId").notNull(),
    action: varchar("action", { length: 100 }).notNull(),
    entityType: varchar("entityType", { length: 50 }).notNull(),
    entityId: int("entityId"),
    changes: json("changes").$type<Record<string, any>>(),
    reason: text("reason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => ({
    userIdIdx: index("userId_idx").on(table.userId),
    entityTypeIdx: index("entityType_idx").on(table.entityType),
  })
);

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = typeof auditLogs.$inferInsert;

/**
 * Email templates for marketing
 */
export const emailTemplates = mysqlTable("email_templates", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  subject: varchar("subject", { length: 255 }).notNull(),
  htmlContent: text("htmlContent").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailTemplate = typeof emailTemplates.$inferSelect;
export type InsertEmailTemplate = typeof emailTemplates.$inferInsert;
