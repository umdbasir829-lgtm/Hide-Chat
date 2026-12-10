import { User, Conversation, Message, CallRecord, StatusItem } from './types';

export const currentUser: User = {
  id: 'user_me',
  name: 'Alex Morgan',
  username: 'alexmorgan',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  status: 'Available for secure messaging 🔒',
  isOnline: true,
  lastSeen: 'Just now',
};

export const sampleUsers: User[] = [
  {
    id: 'user_1',
    name: 'Sarah Connor',
    username: 'sarahc',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    status: 'Busy protecting the future',
    isOnline: true,
    lastSeen: 'Online',
  },
  {
    id: 'user_2',
    name: 'David Miller',
    username: 'davidm',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    status: 'At the office 💻',
    isOnline: false,
    lastSeen: '2 hours ago',
  },
  {
    id: 'user_3',
    name: 'Elena Rostova',
    username: 'elena_r',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    status: 'Traveling ✈️',
    isOnline: true,
    lastSeen: 'Online',
  },
  {
    id: 'user_4',
    name: 'Marcus Vance',
    username: 'marcusv',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    status: 'Offline mode active',
    isOnline: false,
    lastSeen: 'Yesterday at 14:20',
  },
];

export const initialMessages: Record<string, Message[]> = {
  conv_1: [
    {
      id: 'm1',
      senderId: 'user_1',
      recipientId: 'user_me',
      content: 'Hey Alex! Did you review the encrypted payload I sent over?',
      type: 'text',
      timestamp: '10:42 AM',
      isRead: true,
      isDelivered: true,
    },
    {
      id: 'm2',
      senderId: 'user_me',
      recipientId: 'user_1',
      content: 'Yes, looking solid. The zero-knowledge proofs verify correctly.',
      type: 'text',
      timestamp: '10:44 AM',
      isRead: true,
      isDelivered: true,
    },
    {
      id: 'm3',
      senderId: 'user_1',
      recipientId: 'user_me',
      content: 'Voice note briefing (0:14)',
      type: 'voice',
      mediaUrl: 'https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg',
      duration: 14,
      timestamp: '10:45 AM',
      isRead: true,
      isDelivered: true,
    },
  ],
  conv_2: [
    {
      id: 'm4',
      senderId: 'user_2',
      recipientId: 'user_me',
      content: 'Secret project files attached. Keep them in Hide Chat!',
      type: 'file',
      fileName: 'Architecture_Blueprint_v2.pdf',
      mediaUrl: '#',
      timestamp: 'Yesterday',
      isRead: true,
      isDelivered: true,
    },
  ],
  conv_3: [
    {
      id: 'm5',
      senderId: 'user_3',
      recipientId: 'user_me',
      content: 'Confidential meet at 0900 hours.',
      type: 'text',
      timestamp: '08:15 AM',
      isRead: false,
      isDelivered: true,
    },
  ],
};

export const initialConversations: Conversation[] = [
  {
    id: 'conv_1',
    participant: sampleUsers[0],
    lastMessage: initialMessages['conv_1'][initialMessages['conv_1'].length - 1],
    unreadCount: 0,
    isHidden: false,
    disappearingTimer: 'off',
  },
  {
    id: 'conv_2',
    participant: sampleUsers[1],
    lastMessage: initialMessages['conv_2'][initialMessages['conv_2'].length - 1],
    unreadCount: 0,
    isHidden: true,
    disappearingTimer: '24h',
  },
  {
    id: 'conv_3',
    participant: sampleUsers[2],
    lastMessage: initialMessages['conv_3'][initialMessages['conv_3'].length - 1],
    unreadCount: 1,
    isHidden: false,
    disappearingTimer: 'off',
  },
  {
    id: 'conv_4',
    participant: sampleUsers[3],
    lastMessage: {
      id: 'm6',
      senderId: 'user_me',
      recipientId: 'user_4',
      content: 'Catch you later!',
      type: 'text',
      timestamp: 'Dec 8',
      isRead: true,
      isDelivered: true,
    },
    unreadCount: 0,
    isHidden: true,
    disappearingTimer: '7d',
  },
];

export const sampleCalls: CallRecord[] = [
  {
    id: 'c1',
    caller: sampleUsers[0],
    receiver: currentUser,
    type: 'video',
    direction: 'incoming',
    timestamp: 'Today, 09:30 AM',
    duration: '4m 12s',
  },
  {
    id: 'c2',
    caller: currentUser,
    receiver: sampleUsers[1],
    type: 'voice',
    direction: 'outgoing',
    timestamp: 'Yesterday, 16:45 PM',
    duration: '12m 05s',
  },
  {
    id: 'c3',
    caller: sampleUsers[2],
    receiver: currentUser,
    type: 'voice',
    direction: 'missed',
    timestamp: 'Dec 8, 22:10 PM',
    duration: '0m 00s',
  },
];

export const sampleStatuses: StatusItem[] = [
  {
    id: 's1',
    user: sampleUsers[0],
    mediaUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500',
    caption: 'Working on secure protocols 🔒',
    timestamp: '25 minutes ago',
    hasViewed: false,
  },
  {
    id: 's2',
    user: sampleUsers[2],
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=500',
    caption: 'Sunset in Geneva ✈️',
    timestamp: '2 hours ago',
    hasViewed: true,
  },
];
