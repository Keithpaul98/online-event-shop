// Order-related types and interfaces

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Order {
    id: string;
    customerId: string;
    customer?: any; // Will be populated with User data
    orderNumber: string;
    subtotal: number;
    taxAmount: number;
    shippingAmount: number;
    totalAmount: number;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod?: string;
    paymentReference?: string;
    shippingAddress: OrderAddress;
    billingAddress?: OrderAddress;
    trackingNumber?: string;
    notes?: string;
    items: OrderItem[];
    eventBookings: OrderEventBooking[];
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    product?: any; // Will be populated with Product data
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    createdAt: Date;
}

export interface OrderEventBooking {
    id: string;
    orderId: string;
    eventBookingId: string;
    eventBooking?: any; // Will be populated with EventBooking data
    createdAt: Date;
}

export interface OrderAddress {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
}

// Shopping cart
export interface CartItem {
    productId: string;
    product?: any; // Will be populated with Product data
    quantity: number;
    unitPrice: number;
    totalPrice: number;
}

export interface CartEventBooking {
    eventBookingId: string;
    eventBooking?: any; // Will be populated with EventBooking data
    totalCost: number;
}

export interface ShoppingCart {
    id: string;
    customerId?: string;
    sessionId?: string;
    items: CartItem[];
    eventBookings: CartEventBooking[];
    subtotal: number;
    estimatedTax: number;
    estimatedShipping: number;
    estimatedTotal: number;
    createdAt: Date;
    updatedAt: Date;
}

// Order creation and management
export interface CreateOrderData {
    items: {
        productId: string;
        quantity: number;
    }[];
    eventBookingIds?: string[];
    shippingAddress: OrderAddress;
    billingAddress?: OrderAddress;
    paymentMethod: string;
    notes?: string;
}

export interface UpdateOrderStatusData {
    status: OrderStatus;
    trackingNumber?: string;
    notes?: string;
}

export interface PaymentData {
    orderId: string;
    paymentMethod: string;
    amount: number;
    currency: string;
    paymentReference?: string;
}

// Order filtering and search
export interface OrderFilters {
    status?: OrderStatus;
    paymentStatus?: PaymentStatus;
    customerId?: string;
    dateFrom?: Date;
    dateTo?: Date;
    minAmount?: number;
    maxAmount?: number;
}

export interface OrderSearchParams extends OrderFilters {
    page: number;
    limit: number;
    sortBy?: 'createdAt' | 'totalAmount' | 'status';
    sortOrder?: 'asc' | 'desc';
}

// Order analytics
export interface OrderSummary {
    totalOrders: number;
    totalRevenue: number;
    averageOrderValue: number;
    topProducts: {
        productId: string;
        productName: string;
        quantitySold: number;
        revenue: number;
    }[];
    ordersByStatus: {
        [key in OrderStatus]: number;
    };
}

export interface SalesMetrics {
    period: 'day' | 'week' | 'month' | 'year';
    startDate: Date;
    endDate: Date;
    totalSales: number;
    totalOrders: number;
    averageOrderValue: number;
    salesByDay: {
        date: Date;
        sales: number;
        orders: number;
    }[];
}