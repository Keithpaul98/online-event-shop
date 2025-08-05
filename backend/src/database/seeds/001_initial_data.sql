-- Initial seed data for Online Event Shop
-- This file contains the basic data needed to get the application running

-- Insert product categories
INSERT INTO product_categories (id, name, description, sort_order) VALUES
  (uuid_generate_v4(), 'Clothes', 'Fashion and clothing items', 1),
  (uuid_generate_v4(), 'Bags', 'Handbags, backpacks, and accessories', 2),
  (uuid_generate_v4(), 'Bottles', 'Water bottles, drinkware, and containers', 3),
  (uuid_generate_v4(), 'Perfumes', 'Fragrances and personal care', 4)
ON CONFLICT (name) DO NOTHING;

-- Insert event packages
INSERT INTO event_packages (id, name, type, description, base_price, max_guests, duration_hours, included_services) VALUES
  (
    uuid_generate_v4(),
    'Birthday Party Basic',
    'party',
    'Perfect for intimate birthday celebrations with close friends and family',
    299.99,
    15,
    4,
    ARRAY['Decorations', 'Basic setup', 'Cleanup', 'Party coordinator']
  ),
  (
    uuid_generate_v4(),
    'Birthday Party Premium',
    'party',
    'Comprehensive birthday party package with all the bells and whistles',
    599.99,
    30,
    6,
    ARRAY['Premium decorations', 'Full setup', 'Cleanup', 'Party coordinator', 'Photography', 'Entertainment', 'Catering coordination']
  ),
  (
    uuid_generate_v4(),
    'Casual Get-Together',
    'get_together',
    'Relaxed gathering for friends, family, or colleagues',
    199.99,
    20,
    3,
    ARRAY['Basic decorations', 'Setup', 'Cleanup', 'Music system']
  ),
  (
    uuid_generate_v4(),
    'Corporate Get-Together',
    'get_together',
    'Professional networking and team building events',
    499.99,
    50,
    4,
    ARRAY['Professional setup', 'AV equipment', 'Catering coordination', 'Event coordinator', 'Cleanup']
  ),
  (
    uuid_generate_v4(),
    'Romantic Proposal Basic',
    'proposal',
    'Intimate and romantic proposal setup for your special moment',
    399.99,
    2,
    2,
    ARRAY['Romantic decorations', 'Lighting setup', 'Music', 'Photography', 'Cleanup']
  ),
  (
    uuid_generate_v4(),
    'Romantic Proposal Premium',
    'proposal',
    'Elaborate proposal experience with all the romantic touches',
    799.99,
    10,
    3,
    ARRAY['Premium romantic decorations', 'Professional lighting', 'Live music', 'Professional photography', 'Videography', 'Flowers', 'Champagne service', 'Cleanup']
  )
ON CONFLICT DO NOTHING;

-- Insert sample products for each category
DO $$
DECLARE
    clothes_cat_id UUID;
    bags_cat_id UUID;
    bottles_cat_id UUID;
    perfumes_cat_id UUID;
BEGIN
    -- Get category IDs
    SELECT id INTO clothes_cat_id FROM product_categories WHERE name = 'Clothes';
    SELECT id INTO bags_cat_id FROM product_categories WHERE name = 'Bags';
    SELECT id INTO bottles_cat_id FROM product_categories WHERE name = 'Bottles';
    SELECT id INTO perfumes_cat_id FROM product_categories WHERE name = 'Perfumes';

    -- Insert sample clothes
    INSERT INTO products (id, name, description, category_id, price, inventory, sku, featured) VALUES
      (uuid_generate_v4(), 'Classic White T-Shirt', 'Comfortable cotton t-shirt perfect for any occasion', clothes_cat_id, 24.99, 100, 'CLO-TSH-001', true),
      (uuid_generate_v4(), 'Denim Jacket', 'Stylish denim jacket for a casual look', clothes_cat_id, 79.99, 50, 'CLO-JAC-001', false),
      (uuid_generate_v4(), 'Summer Dress', 'Light and breezy summer dress', clothes_cat_id, 59.99, 75, 'CLO-DRS-001', true),
      (uuid_generate_v4(), 'Formal Blazer', 'Professional blazer for business occasions', clothes_cat_id, 129.99, 30, 'CLO-BLZ-001', false);

    -- Insert sample bags
    INSERT INTO products (id, name, description, category_id, price, inventory, sku, featured) VALUES
      (uuid_generate_v4(), 'Leather Handbag', 'Elegant leather handbag for everyday use', bags_cat_id, 89.99, 40, 'BAG-HND-001', true),
      (uuid_generate_v4(), 'Travel Backpack', 'Durable backpack perfect for travel and hiking', bags_cat_id, 69.99, 60, 'BAG-BCK-001', false),
      (uuid_generate_v4(), 'Evening Clutch', 'Sophisticated clutch for special occasions', bags_cat_id, 45.99, 25, 'BAG-CLT-001', true),
      (uuid_generate_v4(), 'Laptop Bag', 'Professional laptop bag with multiple compartments', bags_cat_id, 79.99, 35, 'BAG-LAP-001', false);

    -- Insert sample bottles
    INSERT INTO products (id, name, description, category_id, price, inventory, sku, featured) VALUES
      (uuid_generate_v4(), 'Stainless Steel Water Bottle', 'Insulated water bottle keeps drinks cold for 24 hours', bottles_cat_id, 29.99, 80, 'BOT-WAT-001', true),
      (uuid_generate_v4(), 'Glass Water Bottle', 'Eco-friendly glass water bottle with silicone sleeve', bottles_cat_id, 24.99, 65, 'BOT-GLS-001', false),
      (uuid_generate_v4(), 'Sports Bottle', 'BPA-free sports bottle with easy-drink spout', bottles_cat_id, 19.99, 90, 'BOT-SPT-001', true),
      (uuid_generate_v4(), 'Thermal Coffee Mug', 'Double-wall thermal mug for hot beverages', bottles_cat_id, 34.99, 45, 'BOT-COF-001', false);

    -- Insert sample perfumes
    INSERT INTO products (id, name, description, category_id, price, inventory, sku, featured) VALUES
      (uuid_generate_v4(), 'Fresh Citrus Perfume', 'Light and refreshing citrus fragrance', perfumes_cat_id, 49.99, 30, 'PRF-CIT-001', true),
      (uuid_generate_v4(), 'Evening Rose Perfume', 'Elegant rose fragrance for special occasions', perfumes_cat_id, 69.99, 25, 'PRF-ROS-001', false),
      (uuid_generate_v4(), 'Ocean Breeze Cologne', 'Fresh ocean-inspired cologne', perfumes_cat_id, 39.99, 40, 'PRF-OCN-001', true),
      (uuid_generate_v4(), 'Vanilla Musk Perfume', 'Warm and inviting vanilla musk fragrance', perfumes_cat_id, 59.99, 35, 'PRF-VAN-001', false);

END $$;

-- Insert a default admin user (password: admin123 - should be changed in production)
INSERT INTO users (id, email, password_hash, first_name, last_name, role, is_active, email_verified) VALUES
  (uuid_generate_v4(), 'admin@onlineeventshop.com', '$2b$10$rOzJqQZJqQZJqQZJqQZJqO7K8K8K8K8K8K8K8K8K8K8K8K8K8K8K8', 'Admin', 'User', 'admin', true, true)
ON CONFLICT (email) DO NOTHING;

-- Insert default user preferences for the admin
INSERT INTO user_preferences (user_id, email_notifications, push_notifications, event_reminders, order_updates)
SELECT id, true, true, true, true FROM users WHERE email = 'admin@onlineeventshop.com'
ON CONFLICT (user_id) DO NOTHING;