import React, { useState } from 'react';
import { Lock, Fingerprint, ShieldCheck, X } from 'lucide-react';

interface HiddenChatPinModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

export const HiddenChatPinModal: React.FC<HiddenChatPinModalProps> = ({ onSuccess, onClose }) => {
  const [pin, setPin] = useState(['', '', '', '']);
  const [error, setError] = useState(false);

  const handleDigitInput = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setError(false);

    // Auto advance focus or verify
    if (value && index < 3) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }

    if (index === 3 && value) {
      const enteredPin = newPin.join('');
      if (enteredPin === '1234') {
        onSuccess();
      } else {
        setError(true);
        setPin(['', '', '', '']);
        document.getElementById('pin-0')?.focus();
      }
    }
  };

  const handleBiometricSimulate = () => {
    // Simulate successful fingerprint scan
    onSuccess();
  };

  return (
    <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-white animate-fadeIn">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
      >
        <X size={20} />
      </button>

      <div className="w-16 h-16 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mb-4 text-indigo-400">
        <Lock size={32} />
      </div>

      <h2 className="text-xl font-bold mb-1">Enter Hidden Chat PIN</h2>
      <p className="text-xs text-zinc-400 text-center mb-6">
        Protected by zero-knowledge encryption & biometric lock (Default PIN: 1234)
      </p>

      <div className="flex space-x-3 mb-6">
        {pin.map((digit, idx) => (
          <input
            key={idx}
            id={`pin-${idx}`}
            type="password"
            maxLength={1}
            value={digit}
            onChange={(e) => handleDigitInput(idx, e.target.value)}
            className={`w-12 h-14 text-center text-2xl font-bold bg-zinc-900 border rounded-xl focus:outline-none focus:ring-2 ${
              error ? 'border-red-500 focus:ring-red-500' : 'border-zinc-700 focus:ring-indigo-500'
            }`}
          />
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-400 mb-4 animate-bounce">
          Incorrect PIN. Try 1234.
        </p>
      )}

      <div className="flex flex-col items-center space-y-3 w-full max-w-xs">
        <button
          onClick={handleBiometricSimulate}
          className="w-full py-3 px-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl flex items-center justify-center space-x-2 text-sm font-medium border border-zinc-700 transition"
        >
          <Fingerprint size={20} className="text-indigo-400" />
          <span>Use Biometric / Fingerprint</span>
        </button>

        <div className="flex items-center space-x-1 text-[11px] text-zinc-500 pt-2">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>End-to-end encrypted storage container</span>
        </div>
      </div>
    </div>
  );
};
