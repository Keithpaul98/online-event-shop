// Chat and communication types

export type ConversationStatus = 'active' | 'resolved' | 'pending';
export type ConversationPriority = 'low' | 'normal' | 'high' | 'urgent';
export type SenderType = 'customer' | 'admin';

export interface ChatConversation {
    id: string;
    customerId: string;
    customer?: any; // Will be populated with User data
    adminId?: string;
    admin?: any; // Will be populated with User data
    status: ConversationStatus;
    priority: ConversationPriority;
    subject?: string;
    messages: ChatMessage[];
    unreadCount: number;
    lastMessage?: ChatMessage;
    createdAt: Date;
    updatedAt: Date;
    lastMessageAt: Date;
}

export interface ChatMessage {
    id: string;
    conversationId: string;
    senderId: string;
    sender?: any; // Will be populated with User data
    senderType: SenderType;
    content: string;
    attachments?: MessageAttachment[];
    isRead: boolean;
    createdAt: Date;
}

export interface MessageAttachment {
    id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    url: string;
}

// Chat management
export interface CreateConversationData {
    customerId: string;
    subject?: string;
    initialMessage: string;
    priority?: ConversationPriority;
}

export interface SendMessageData {
    conversationId: string;
    content: string;
    attachments?: File[];
}

export interface UpdateConversationData {
    status?: ConversationStatus;
    priority?: ConversationPriority;
    adminId?: string;
}

// Chat filtering and search
export interface ChatFilters {
    status?: ConversationStatus;
    priority?: ConversationPriority;
    adminId?: string;
    customerId?: string;
    hasUnread?: boolean;
    dateFrom?: Date;
    dateTo?: Date;
}

export interface ChatSearchParams extends ChatFilters {
    page: number;
    limit: number;
    sortBy?: 'lastMessageAt' | 'createdAt' | 'priority';
    sortOrder?: 'asc' | 'desc';
}

// Real-time chat events
export interface ChatEvent {
    type: 'message' | 'typing' | 'read' | 'conversation_updated';
    conversationId: string;
    userId: string;
    data?: any;
    timestamp: Date;
}

export interface TypingIndicator {
    conversationId: string;
    userId: string;
    isTyping: boolean;
}

// Chat analytics
export interface ChatMetrics {
    totalConversations: number;
    activeConversations: number;
    averageResponseTime: number; // in minutes
    resolutionRate: number; // percentage
    conversationsByStatus: {
        [key in ConversationStatus]: number;
    };
    conversationsByPriority: {
        [key in ConversationPriority]: number;
    };
}