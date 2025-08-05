// Event-related types and interfaces

export type EventType = 'party' | 'get_together' | 'proposal' | 'other';
export type EventStatus = 'pending' | 'estimated' | 'approved' | 'rejected' | 'completed';
export type BookingStatus = 'confirmed' | 'pending' | 'completed' | 'cancelled';

export interface EventPackage {
    id: string;
    name: string;
    type: EventType;
    description?: string;
    basePrice: number;
    maxGuests?: number;
    durationHours?: number;
    includedServices: string[];
    isActive: boolean;
    featured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface CustomEventRequest {
    id: string;
    customerId: string;
    customer?: any; // Will be populated with User data
    eventType: string;
    eventDate: Date;
    eventTime?: string;
    location?: string;
    guestCount: number;
    theme?: string;
    specialRequirements?: string;
    budgetRange?: string;
    status: EventStatus;
    estimatedCost?: number;
    estimateDetails?: EstimateItem[];
    adminNotes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface EstimateItem {
    id: string;
    name: string;
    description?: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    category: string;
}

export interface EventBooking {
    id: string;
    customerId: string;
    customer?: any; // Will be populated with User data
    eventPackageId?: string;
    eventPackage?: EventPackage;
    customRequestId?: string;
    customRequest?: CustomEventRequest;
    eventDate: Date;
    eventTime?: string;
    location?: string;
    guestCount: number;
    totalCost: number;
    status: BookingStatus;
    specialInstructions?: string;
    createdAt: Date;
    updatedAt: Date;
}

// Event creation and management
export interface CreateEventPackageData {
    name: string;
    type: EventType;
    description?: string;
    basePrice: number;
    maxGuests?: number;
    durationHours?: number;
    includedServices: string[];
    featured?: boolean;
}

export interface UpdateEventPackageData extends Partial<CreateEventPackageData> {
    isActive?: boolean;
}

export interface CreateCustomEventRequestData {
    eventType: string;
    eventDate: Date;
    eventTime?: string;
    location?: string;
    guestCount: number;
    theme?: string;
    specialRequirements?: string;
    budgetRange?: string;
}

export interface CreateEventBookingData {
    eventPackageId?: string;
    customRequestId?: string;
    eventDate: Date;
    eventTime?: string;
    location?: string;
    guestCount: number;
    totalCost: number;
    specialInstructions?: string;
}

// Event filtering and search
export interface EventFilters {
    type?: EventType;
    status?: EventStatus | BookingStatus;
    dateFrom?: Date;
    dateTo?: Date;
    customerId?: string;
}

export interface EventSearchParams extends EventFilters {
    page: number;
    limit: number;
    sortBy?: 'eventDate' | 'createdAt' | 'totalCost';
    sortOrder?: 'asc' | 'desc';
}

// Automated estimation
export interface EstimationRule {
    id: string;
    eventType: string;
    guestCountMin: number;
    guestCountMax: number;
    basePrice: number;
    pricePerGuest: number;
    includedServices: string[];
    additionalCosts: {
        [key: string]: number;
    };
}

export interface EstimationRequest {
    eventType: string;
    guestCount: number;
    eventDate: Date;
    location?: string;
    specialRequirements?: string[];
}

export interface EstimationResponse {
    canAutoEstimate: boolean;
    estimatedCost?: number;
    estimateBreakdown?: EstimateItem[];
    requiresManualReview: boolean;
    reasons?: string[];
}