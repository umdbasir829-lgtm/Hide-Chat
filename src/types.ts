export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: string;
  isOnline: boolean;
  lastSeen: string;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  type: 'text' | 'voice' | 'image' | 'video' | 'file';
  mediaUrl?: string;
  duration?: number;
  fileName?: string;
  timestamp: string;
  isRead: boolean;
  isDelivered: boolean;
  replyToId?: string;
  isForwarded?: boolean;
  isStarred?: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage?: Message;
  unreadCount: number;
  isHidden: boolean;
  disappearingTimer?: 'off' | '24h' | '7d' | '90d';
}

export interface CallRecord {
  id: string;
  caller: User;
  receiver: User;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing' | 'missed';
  timestamp: string;
  duration: string;
}

export interface StatusItem {
  id: string;
  user: User;
  mediaUrl: string;
  caption: string;
  timestamp: string;
  hasViewed: boolean;
}
