import React, { useState } from 'react';
import { MessageSquare, Phone, Search, User as UserIcon, Wifi, Battery, Signal, Radio } from 'lucide-react';
import { User, Conversation, Message, CallRecord, StatusItem } from '../types';
import { currentUser as initialCurrentUser, sampleUsers, initialConversations, initialMessages, sampleCalls, sampleStatuses } from '../mockData';
import { AuthScreen } from './android/AuthScreen';
import { ChatListScreen } from './android/ChatListScreen';
import { ChatDetailScreen } from './android/ChatDetailScreen';
import { CallsScreen } from './android/CallsScreen';
import { SearchScreen } from './android/SearchScreen';
import { ProfileScreen } from './android/ProfileScreen';
import { StatusScreen } from './android/StatusScreen';
import { CallModal } from './android/CallModal';

export const AndroidSimulator: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentUser, setCurrentUser] = useState<User>(initialCurrentUser);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>([...sampleUsers, initialCurrentUser]);
  const [currentTab, setCurrentTab] = useState<'chats' | 'updates' | 'calls' | 'search' | 'profile'>('chats');
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(initialMessages);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [calls, setCalls] = useState<CallRecord[]>(sampleCalls);
  const [statuses, setStatuses] = useState<StatusItem[]>(sampleStatuses);
  const [activeCall, setActiveCall] = useState<{ remoteUser: User; type: 'voice' | 'video'; direction: 'incoming' | 'outgoing' } | null>(null);

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleSendMessage = (
    content: string,
    type: 'text' | 'voice' | 'image' | 'file' = 'text',
    mediaUrl?: string,
    duration?: number,
    fileName?: string
  ) => {
    if (!activeConversation) return;

    const newMessage: Message = {
      id: 'm_' + Date.now(),
      senderId: currentUser.id,
      recipientId: activeConversation.participant.id,
      content,
      type,
      mediaUrl,
      duration,
      fileName,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      isDelivered: true,
    };

    const convId = activeConversation.id;
    const participant = activeConversation.participant;
    const updatedMsgs = [...(messagesMap[convId] || []), newMessage];
    setMessagesMap((prev) => ({ ...prev, [convId]: updatedMsgs }));

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId ? { ...c, lastMessage: newMessage } : c
      )
    );

    // Simulate realistic incoming reply after 1.5s for real testing
    setTimeout(() => {
      const replyReplies = [
        `Got it, Alex! End-to-end encrypted connection is active. 🔒`,
        `Received loud and clear! 👍`,
        `Checked and verified. Everything looks great!`,
        `Thanks for reaching out on Hide Chat!`,
      ];
      const randomReply = replyReplies[Math.floor(Math.random() * replyReplies.length)];

      const incomingMsg: Message = {
        id: 'reply_' + Date.now(),
        senderId: participant.id,
        recipientId: currentUser.id,
        content: randomReply,
        type: 'text',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: true,
        isDelivered: true,
      };

      setMessagesMap((prev) => ({
        ...prev,
        [convId]: [...(prev[convId] || []), incomingMsg],
      }));

      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId ? { ...c, lastMessage: incomingMsg } : c
        )
      );
    }, 1600);
  };

  const handleDeleteConversation = (convId: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== convId));
    setMessagesMap((prev) => {
      const copy = { ...prev };
      delete copy[convId];
      return copy;
    });
    setActiveConversation(null);
  };

  const handleDeleteMessage = (messageId: string) => {
    if (!activeConversation) return;
    const convId = activeConversation.id;
    const updated = (messagesMap[convId] || []).filter((m) => m.id !== messageId);
    setMessagesMap((prev) => ({ ...prev, [convId]: updated }));
    const last = updated[updated.length - 1];
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, lastMessage: last } : c))
    );
  };

  const handleToggleHide = (convId: string) => {
    setConversations(
      conversations.map((c) =>
        c.id === convId ? { ...c, isHidden: !c.isHidden } : c
      )
    );
    if (activeConversation?.id === convId) {
      setActiveConversation((prev) => prev ? { ...prev, isHidden: !prev.isHidden } : null);
    }
  };

  const handleStartCall = (type: 'voice' | 'video') => {
    if (!activeConversation) return;
    setActiveCall({
      remoteUser: activeConversation.participant,
      type,
      direction: 'outgoing',
    });
  };

  const handleStartNewCallFromCalls = (user: User, type: 'voice' | 'video') => {
    setActiveCall({
      remoteUser: user,
      type,
      direction: 'outgoing',
    });
  };

  const handleEndCall = (durationSecs: number) => {
    if (activeCall) {
      const mins = Math.floor(durationSecs / 60);
      const secs = durationSecs % 60;
      const durationStr = `${mins}m ${secs.toString().padStart(2, '0')}s`;

      const newRecord: CallRecord = {
        id: 'call_' + Date.now(),
        caller: currentUser,
        receiver: activeCall.remoteUser,
        type: activeCall.type,
        direction: activeCall.direction,
        timestamp: 'Just now',
        duration: durationStr,
      };
      setCalls((prev) => [newRecord, ...prev]);
    }
    setActiveCall(null);
  };

  const handleStartChatWithUser = (user: User) => {
    let existing = conversations.find((c) => c.participant.id === user.id);
    if (!existing) {
      const newConvId = 'conv_' + Date.now();
      existing = {
        id: newConvId,
        participant: user,
        unreadCount: 0,
        isHidden: false,
        disappearingTimer: 'off',
      };
      setConversations([existing, ...conversations]);
      setMessagesMap({ ...messagesMap, [newConvId]: [] });
    }
    setCurrentTab('chats');
    setActiveConversation(existing);
  };

  return (
    <div className="flex flex-col items-center justify-center py-6 px-4">
      {/* Android Device Shell */}
      <div className="w-[380px] h-[780px] bg-zinc-950 rounded-[48px] border-[10px] border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col ring-1 ring-zinc-700">
        
        {/* Android Top Status Bar */}
        <div className="bg-zinc-950 text-white px-6 py-2.5 flex items-center justify-between text-xs select-none z-30 shrink-0">
          <span className="font-mono font-semibold">{currentTime}</span>
          <div className="w-20 h-4 bg-zinc-900 rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-2 flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
          </div>
          <div className="flex items-center space-x-1.5 text-zinc-300">
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={14} className="text-emerald-400" />
          </div>
        </div>

        {/* Device Content Screen */}
        <div className="flex-1 relative overflow-hidden flex flex-col bg-zinc-950">
          {!isLoggedIn ? (
            <AuthScreen
              existingUsers={registeredUsers}
              onLogin={(user) => {
                setRegisteredUsers((prev) => [...prev, user]);
                setCurrentUser(user);
                setIsLoggedIn(true);
              }}
            />
          ) : activeConversation ? (
            <ChatDetailScreen
              conversation={activeConversation}
              currentUser={currentUser}
              messages={messagesMap[activeConversation.id] || []}
              onBack={() => setActiveConversation(null)}
              onSendMessage={handleSendMessage}
              onStartCall={handleStartCall}
              onToggleHide={handleToggleHide}
              onDeleteConversation={handleDeleteConversation}
              onDeleteMessage={handleDeleteMessage}
            />
          ) : (
            <>
              {/* Active Tab View */}
              <div className="flex-1 overflow-hidden pt-2">
                {currentTab === 'chats' && (
                  <ChatListScreen
                    conversations={conversations}
                    onSelectConversation={(conv) => setActiveConversation(conv)}
                    onOpenSearch={() => setCurrentTab('search')}
                    currentUser={currentUser}
                  />
                )}
                {currentTab === 'updates' && (
                  <StatusScreen
                    statuses={statuses}
                    currentUser={currentUser}
                  />
                )}
                {currentTab === 'calls' && (
                  <CallsScreen
                    calls={calls}
                    onStartNewCall={handleStartNewCallFromCalls}
                  />
                )}
                {currentTab === 'search' && (
                  <SearchScreen
                    allUsers={registeredUsers}
                    currentUser={currentUser}
                    onStartChatWithUser={handleStartChatWithUser}
                    onStartCall={handleStartNewCallFromCalls}
                  />
                )}
                {currentTab === 'profile' && (
                  <ProfileScreen
                    currentUser={currentUser}
                    onUpdateUser={(updated) => setCurrentUser(updated)}
                    onLogout={() => setIsLoggedIn(false)}
                  />
                )}
              </div>

              {/* Android Bottom Navigation Bar (WhatsApp style 5 tabs) */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-zinc-950/95 backdrop-blur border-t border-zinc-900 flex items-center justify-around px-2 z-20">
                <button
                  onClick={() => setCurrentTab('chats')}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
                    currentTab === 'chats' ? 'text-indigo-400 bg-indigo-600/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <MessageSquare size={18} />
                  <span className="text-[9px] font-medium mt-1">Chats</span>
                </button>

                <button
                  onClick={() => setCurrentTab('updates')}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
                    currentTab === 'updates' ? 'text-indigo-400 bg-indigo-600/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Radio size={18} />
                  <span className="text-[9px] font-medium mt-1">Updates</span>
                </button>

                <button
                  onClick={() => setCurrentTab('calls')}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
                    currentTab === 'calls' ? 'text-indigo-400 bg-indigo-600/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Phone size={18} />
                  <span className="text-[9px] font-medium mt-1">Calls</span>
                </button>

                <button
                  onClick={() => setCurrentTab('search')}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
                    currentTab === 'search' ? 'text-indigo-400 bg-indigo-600/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Search size={18} />
                  <span className="text-[9px] font-medium mt-1">Search</span>
                </button>

                <button
                  onClick={() => setCurrentTab('profile')}
                  className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
                    currentTab === 'profile' ? 'text-indigo-400 bg-indigo-600/10' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <UserIcon size={18} />
                  <span className="text-[9px] font-medium mt-1">Profile</span>
                </button>
              </div>
            </>
          )}

          {/* Active Call Modal Overlay */}
          {activeCall && (
            <CallModal
              remoteUser={activeCall.remoteUser}
              type={activeCall.type}
              direction={activeCall.direction}
              onEndCall={handleEndCall}
            />
          )}
        </div>

        {/* Android Gesture Navigation Bar */}
        <div className="h-5 bg-zinc-950 flex items-center justify-center pb-1 z-30 shrink-0">
          <div className="w-32 h-1 bg-zinc-700 rounded-full" />
        </div>
      </div>
    </div>
  );
};
