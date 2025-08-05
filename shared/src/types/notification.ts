// Notification types and interfaces

export type NotificationType =
    | 'order_created'
    | 'order_updated'
    | 'order_shipped'
    | 'order_delivered'
    | 'payment_received'
    | 'payment_failed'
    | 'event_reminder'
    | 'event_confirmed'
    | 'event_cancelled'
    | 'custom_event_estimate'
    | 'custom_event_approved'
    | 'chat_message'
    | 'inventory_low'
    | 'system_alert'
    | 'marketing';

export type RecipientType = 'customer' | 'admin';

export interface Notification {
    id: string;
    recipientId: string;
    recipient?: any; // Will be populated with User data
    recipientType: RecipientType;
    type: NotificationType;
    title: string;
    message: string;
    data?: NotificationData;
    isRead: boolean;
    isSent: boolean;
    sentAt?: Date;
    createdAt: Date;
}

export interface NotificationData {
    orderId?: string;
    eventBookingId?: string;
    customEventRequestId?: string;
    conversationId?: string;
    productId?: string;
    url?: string;
    actionRequired?: boolean;
    [key: string]: any;
}

// Notification creation and management
export interface CreateNotificationData {
    recipientId: string;
    recipientType: RecipientType;
    type: NotificationType;
    title: string;
    message: string;
    data?: NotificationData;
}

export interface BulkNotificationData {
    recipientIds: string[];
    recipientType: RecipientType;
    type: NotificationType;
    title: string;
    message: string;
    data?: NotificationData;
}

// Notification preferences
export interface NotificationPreferences {
    userId: string;
    emailNotifications: boolean;
    pushNotifications: boolean;
    smsNotifications: boolean;
    notificationTypes: {
        [key in NotificationType]: {
            email: boolean;
            push: boolean;
            sms: boolean;
        };
    };
}

// Notification filtering and search
export interface NotificationFilters {
    recipientId?: string;
    recipientType?: RecipientType;
    type?: NotificationType;
    isRead?: boolean;
    isSent?: boolean;
    dateFrom?: Date;
    dateTo?: Date;
}

export interface NotificationSearchParams extends NotificationFilters {
    page: number;
    limit: number;
    sortBy?: 'createdAt' | 'sentAt';
    sortOrder?: 'asc' | 'desc';
}

// Notification templates
export interface NotificationTemplate {
    id: string;
    type: NotificationType;
    name: string;
    subject: string;
    emailTemplate: string;
    pushTemplate: string;
    smsTemplate: string;
    variables: string[]; // Available template variables
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Real-time notification events
export interface NotificationEvent {
    type: 'notification_created' | 'notification_read' | 'notification_sent';
    notification: Notification;
    timestamp: Date;
}

// Notification delivery
export interface DeliveryResult {
    notificationId: string;
    channel: 'email' | 'push' | 'sms';
    success: boolean;
    error?: string;
    deliveredAt?: Date;
}

// Notification analytics
export interface NotificationMetrics {
    totalSent: number;
    totalDelivered: number;
    totalRead: number;
    deliveryRate: number; // percentage
    readRate: number; // percentage
    notificationsByType: {
        [key in NotificationType]: {
            sent: number;
            delivered: number;
            read: number;
        };
    };
}