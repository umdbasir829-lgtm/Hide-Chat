import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Mic, Paperclip, Image as ImageIcon, CheckCheck, Play, Pause, Lock, Eye, EyeOff, FileText } from 'lucide-react';
import { Conversation, Message, User } from '../../types';
import { AudioRecorderModal } from './AudioRecorderModal';

interface ChatDetailScreenProps {
  conversation: Conversation;
  currentUser: User;
  messages: Message[];
  onBack: () => void;
  onSendMessage: (content: string, type?: 'text' | 'voice' | 'image' | 'file', mediaUrl?: string, duration?: number, fileName?: string) => void;
  onStartCall: (type: 'voice' | 'video') => void;
  onToggleHide: (convId: string) => void;
}

export const ChatDetailScreen: React.FC<ChatDetailScreenProps> = ({
  conversation,
  currentUser,
  messages,
  onBack,
  onSendMessage,
  onStartCall,
  onToggleHide,
}) => {
  const [inputText, setInputText] = useState('');
  const [showRecorder, setShowRecorder] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<string | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim(), 'text');
    setInputText('');
  };

  const handleSendImage = () => {
    onSendMessage('Shared image attachment', 'image', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500');
  };

  const handleSendFile = () => {
    onSendMessage('Confidential document attached', 'file', '#', undefined, 'Project_Spec_v4.pdf');
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-white relative animate-fadeIn">
      {/* Top Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/95 backdrop-blur sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="relative">
            <img src={conversation.participant.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
            {conversation.participant.isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-zinc-950" />
            )}
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h2 className="text-sm font-bold">{conversation.participant.name}</h2>
              {conversation.isHidden && <Lock size={12} className="text-indigo-400" />}
            </div>
            <p className="text-[11px] text-zinc-400">
              {conversation.participant.isOnline ? 'Online' : conversation.participant.lastSeen}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1 relative">
          <button
            onClick={() => onStartCall('voice')}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <Phone size={18} />
          </button>
          <button
            onClick={() => onStartCall('video')}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <Video size={18} />
          </button>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-300 transition"
          >
            <MoreVertical size={18} />
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 top-12 w-48 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl py-2 z-30">
              <button
                onClick={() => {
                  onToggleHide(conversation.id);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-2.5 text-left text-xs flex items-center space-x-2.5 hover:bg-zinc-800 text-zinc-200"
              >
                {conversation.isHidden ? <Eye size={16} className="text-emerald-400" /> : <EyeOff size={16} className="text-indigo-400" />}
                <span>{conversation.isHidden ? 'Unhide Chat' : 'Hide Conversation'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/40 via-zinc-950 to-zinc-950">
        <div className="text-center my-2">
          <span className="text-[10px] bg-zinc-900 text-zinc-400 px-3 py-1 rounded-full border border-zinc-800 font-medium">
            🔒 Messages are end-to-end encrypted
          </span>
        </div>

        {messages.map((msg) => {
          const isMe = msg.senderId === currentUser.id;
          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[78%] rounded-2xl px-4 py-3 shadow-sm ${
                  isMe
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-zinc-900 text-zinc-100 rounded-bl-none border border-zinc-800'
                }`}
              >
                {msg.type === 'text' && (
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                )}

                {msg.type === 'image' && (
                  <div className="space-y-2">
                    <img src={msg.mediaUrl} alt="shared" className="rounded-xl object-cover max-h-48 w-full" />
                    <p className="text-xs opacity-90">{msg.content}</p>
                  </div>
                )}

                {msg.type === 'voice' && (
                  <div className="flex items-center space-x-3 py-1">
                    <button
                      onClick={() => setIsPlayingAudio(isPlayingAudio === msg.id ? null : msg.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        isMe ? 'bg-white/20 text-white' : 'bg-indigo-600/20 text-indigo-400'
                      }`}
                    >
                      {isPlayingAudio === msg.id ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <div className="flex-1">
                      <div className="h-1.5 bg-white/20 rounded-full w-32 overflow-hidden">
                        <div className="h-full bg-white w-3/4 rounded-full" />
                      </div>
                      <span className="text-[10px] opacity-80 mt-1 block">Voice Note ({msg.duration}s)</span>
                    </div>
                  </div>
                )}

                {msg.type === 'file' && (
                  <div className="flex items-center space-x-3 py-1 bg-black/20 p-2.5 rounded-xl">
                    <FileText size={24} className={isMe ? 'text-white' : 'text-indigo-400'} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{msg.fileName}</p>
                      <span className="text-[10px] opacity-70">Secure Document</span>
                    </div>
                  </div>
                )}

                <div className={`flex items-center justify-end space-x-1 mt-1 text-[10px] ${isMe ? 'text-indigo-200' : 'text-zinc-500'}`}>
                  <span>{msg.timestamp}</span>
                  {isMe && <CheckCheck size={14} className="text-indigo-200" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-3 bg-zinc-950 border-t border-zinc-900 flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={handleSendImage}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white transition"
          >
            <ImageIcon size={20} />
          </button>
          <button
            type="button"
            onClick={handleSendFile}
            className="p-2 rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white transition"
          >
            <Paperclip size={20} />
          </button>
        </div>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a secure message..."
          className="flex-1 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
        />

        {inputText.trim() ? (
          <button
            type="submit"
            className="p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition"
          >
            <Send size={18} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowRecorder(true)}
            className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-indigo-400 transition"
          >
            <Mic size={20} />
          </button>
        )}
      </form>

      {/* Audio Recorder Modal */}
      {showRecorder && (
        <AudioRecorderModal
          onSendVoice={(audioUrl, duration) => {
            onSendMessage('Voice note', 'voice', audioUrl, duration);
            setShowRecorder(false);
          }}
          onCancel={() => setShowRecorder(false)}
        />
      )}
    </div>
  );
};
