// User-related types and interfaces

export type UserRole = 'customer' | 'admin' | 'super_admin';

export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role: UserRole;
    isActive: boolean;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface Customer extends User {
    role: 'customer';
    addresses: UserAddress[];
    preferences: UserPreferences;
}

export interface Administrator extends User {
    role: 'admin' | 'super_admin';
    permissions: Permission[];
}

export interface UserAddress {
    id: string;
    userId: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    isDefault: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserPreferences {
    id: string;
    userId: string;
    emailNotifications: boolean;
    pushNotifications: boolean;
    smsNotifications: boolean;
    eventReminders: boolean;
    orderUpdates: boolean;
    marketingEmails: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface Permission {
    id: string;
    name: string;
    description: string;
    resource: string;
    action: string;
}

// Authentication types
export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
    refreshToken: string;
}

export interface JWTPayload {
    userId: string;
    email: string;
    role: UserRole;
    iat: number;
    exp: number;
}