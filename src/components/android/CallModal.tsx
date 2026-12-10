import React, { useState, useEffect } from 'react';
import { Phone, Video, Mic, MicOff, Camera, CameraOff, PhoneOff, Volume2, Shield } from 'lucide-react';
import { User } from '../../types';

interface CallModalProps {
  remoteUser: User;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing';
  onEndCall: (durationSeconds: number) => void;
}

export const CallModal: React.FC<CallModalProps> = ({ remoteUser, type, direction, onEndCall }) => {
  const [callState, setCallState] = useState<'ringing' | 'connected'>(direction === 'outgoing' ? 'ringing' : 'ringing');
  const [durationSeconds, setDurationSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (direction === 'outgoing' && callState === 'ringing') {
      timer = setTimeout(() => {
        setCallState('connected');
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [direction, callState]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setDurationSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState]);

  const formatDuration = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleHangup = () => {
    onEndCall(durationSeconds);
  };

  return (
    <div className="absolute inset-0 z-50 bg-zinc-950 flex flex-col justify-between text-white select-none animate-fadeIn">
      {/* Top Bar */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center space-x-2 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-zinc-800">
          <Shield size={14} className="text-emerald-400" />
          <span className="text-xs text-zinc-300 font-medium">WebRTC Encrypted Call</span>
        </div>
        <div className="text-xs text-zinc-400 font-mono">
          {callState === 'connected' ? formatDuration(durationSeconds) : 'Connecting...'}
        </div>
      </div>

      {/* Center Video/Avatar area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {type === 'video' && callState === 'connected' && !isCameraOff ? (
          <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center overflow-hidden">
            <img 
              src={remoteUser.avatar} 
              alt={remoteUser.name}
              className="w-full h-full object-cover filter brightness-90"
            />
            {/* Self camera PiP */}
            <div className="absolute top-6 right-6 w-24 h-36 bg-zinc-800 rounded-xl border border-zinc-700 overflow-hidden shadow-lg">
              <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-zinc-900 flex items-center justify-center text-[11px] text-zinc-400">
                You (Camera)
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center z-10">
            <div className="relative mb-6">
              <div className="absolute -inset-4 rounded-full bg-indigo-500/20 animate-ping" />
              <img 
                src={remoteUser.avatar} 
                alt={remoteUser.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 relative z-10 shadow-2xl"
              />
            </div>
            <h2 className="text-xl font-bold mb-1">{remoteUser.name}</h2>
            <p className="text-xs text-indigo-400 font-mono mb-2">@{remoteUser.username}</p>
            <p className="text-xs text-zinc-400">
              {callState === 'ringing' 
                ? (direction === 'incoming' ? 'Incoming call...' : 'Ringing via WebRTC...')
                : `Connected (${type.toUpperCase()} Call)`}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="p-8 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent flex flex-col items-center z-10">
        {callState === 'ringing' && direction === 'incoming' ? (
          <div className="flex space-x-6 w-full max-w-xs justify-center mb-4">
            <button
              onClick={handleHangup}
              className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center shadow-lg transition transform active:scale-95"
            >
              <PhoneOff size={24} />
            </button>
            <button
              onClick={() => setCallState('connected')}
              className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center shadow-lg transition transform active:scale-95 animate-bounce"
            >
              {type === 'video' ? <Video size={24} /> : <Phone size={24} />}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center space-x-6 mb-8">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
                  isMuted ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                }`}
              >
                {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
              </button>

              {type === 'video' && (
                <button
                  onClick={() => setIsCameraOff(!isCameraOff)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
                    isCameraOff ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                  }`}
                >
                  {isCameraOff ? <CameraOff size={20} /> : <Camera size={20} />}
                </button>
              )}

              <button
                onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition ${
                  isSpeakerOn ? 'bg-indigo-600/30 text-indigo-400 border border-indigo-500/30' : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                }`}
              >
                <Volume2 size={20} />
              </button>
            </div>

            <button
              onClick={handleHangup}
              className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center shadow-xl transition transform active:scale-95"
            >
              <PhoneOff size={24} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
