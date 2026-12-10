import React from 'react';
import { Flame, ShieldCheck, Database, Bell, Video } from 'lucide-react';

export const FirebaseGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 text-white space-y-6">
      <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 backdrop-blur">
        <h2 className="text-xl font-bold mb-1 flex items-center space-x-2">
          <Flame className="text-amber-500" />
          <span>Firebase & WebRTC Production Configuration Guide</span>
        </h2>
        <p className="text-sm text-zinc-400">
          Follow these steps to link your Firebase project and enable real-time messaging, FCM push notifications, and WebRTC calls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-2">
            <Database size={22} />
          </div>
          <h3 className="text-base font-bold">1. Cloud Firestore & Auth Setup</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Enable Email/Password and Anonymous authentication in Firebase Console. Deploy the provided `firestore.rules` for strict document security and access control.
          </p>
        </div>

        <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-2">
            <Bell size={22} />
          </div>
          <h3 className="text-base font-bold">2. Firebase Cloud Messaging (FCM)</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Add `google-services.json` to your `app/` directory. Register `HideChatFirebaseMessagingService` in `AndroidManifest.xml` for high-priority incoming message notifications.
          </p>
        </div>

        <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-2">
            <Video size={22} />
          </div>
          <h3 className="text-base font-bold">3. WebRTC STUN/TURN Signaling</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Configure Google STUN servers (`stun.l.google.com:19302`) in `WebRTCClient.kt` or integrate Twilio/Coturn TURN servers for reliable peer-to-peer voice and video calls behind corporate firewalls.
          </p>
        </div>

        <div className="bg-zinc-900/60 p-6 rounded-3xl border border-zinc-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-2">
            <ShieldCheck size={22} />
          </div>
          <h3 className="text-base font-bold">4. Hide Chat PIN & Biometric Security</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Uses AndroidX BiometricPrompt API (`BiometricManager`) combined with EncryptedSharedPreferences to store hidden conversation tokens securely.
          </p>
        </div>
      </div>
    </div>
  );
};
