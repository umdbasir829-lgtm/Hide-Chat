import React, { useState, useEffect } from 'react';
import { Mic, Square, Send, Trash2, Radio } from 'lucide-react';

interface AudioRecorderModalProps {
  onSendVoice: (audioUrl: string, duration: number) => void;
  onCancel: () => void;
}

export const AudioRecorderModal: React.FC<AudioRecorderModalProps> = ({ onSendVoice, onCancel }) => {
  const [seconds, setSeconds] = useState(0);
  const [isRecording, setIsRecording] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleFinish = () => {
    setIsRecording(false);
    // Sample voice note URL
    const mockAudioUrl = 'https://actions.google.com/sounds/v1/ambiences/rain_heavy.ogg';
    onSendVoice(mockAudioUrl, Math.max(seconds, 1));
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-40 bg-zinc-900 border-t border-zinc-800 p-4 rounded-t-3xl shadow-2xl animate-slideUp text-white flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 animate-pulse">
          <Radio size={20} />
        </div>
        <div>
          <p className="text-sm font-semibold">Recording Voice Message...</p>
          <p className="text-xs font-mono text-indigo-400">{formatTime(seconds)}</p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={onCancel}
          className="p-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition"
        >
          <Trash2 size={18} />
        </button>
        <button
          onClick={handleFinish}
          className="p-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition flex items-center justify-center"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
