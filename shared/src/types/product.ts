// Product-related types and interfaces

export interface ProductCategory {
    id: string;
    name: string;
    description?: string;
    parentId?: string;
    isActive: boolean;
    sortOrder: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductDimensions {
    length: number;
    width: number;
    height: number;
    unit: 'inches' | 'cm';
}

export interface Product {
    id: string;
    name: string;
    description?: string;
    categoryId: string;
    category?: ProductCategory;
    price: number;
    inventory: number;
    lowStockThreshold: number;
    sku?: string;
    weight?: number; // in pounds
    dimensions?: ProductDimensions;
    isActive: boolean;
    featured: boolean;
    images: ProductImage[];
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductImage {
    id: string;
    productId: string;
    imageUrl: string;
    altText?: string;
    isPrimary: boolean;
    sortOrder: number;
    createdAt: Date;
}

// Product filtering and search
export interface ProductFilters {
    categoryId?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    featured?: boolean;
    search?: string;
}

export interface ProductSearchParams extends ProductFilters {
    page: number;
    limit: number;
    sortBy?: 'name' | 'price' | 'createdAt' | 'featured';
    sortOrder?: 'asc' | 'desc';
}

// Admin product management
export interface CreateProductData {
    name: string;
    description?: string;
    categoryId: string;
    price: number;
    inventory: number;
    lowStockThreshold?: number;
    sku?: string;
    weight?: number;
    dimensions?: ProductDimensions;
    featured?: boolean;
}

export interface UpdateProductData extends Partial<CreateProductData> {
    isActive?: boolean;
}

export interface InventoryUpdate {
    productId: string;
    quantity: number;
    operation: 'add' | 'subtract' | 'set';
    reason?: string;
}