# Hide Chat - ProGuard / R8 Optimization & Keep Rules

# Keep Firebase Models for Firestore Serialization
-keepclassmembers class com.hidechat.app.data.model.** {
    <fields>;
    <init>(...);
}
-keep class com.hidechat.app.data.model.** { *; }

# WebRTC Native JNI Rules
-keep class org.webrtc.** { *; }
-dontwarn org.webrtc.**

# Kotlin Coroutines
-keepnames class kotlinx.coroutines.internal.MainDispatcherFactory { *; }
-keepnames class kotlinx.coroutines.CoroutineExceptionHandler { *; }
-keepclassmembernames class kotlinx.** {
    volatile <fields>;
}

# AndroidX Biometric & Security Crypto
-keep class androidx.biometric.** { *; }
-dontwarn androidx.biometric.**
-keep class androidx.security.crypto.** { *; }

# Hilt & Dagger
-keep class * extends dagger.hilt.android.HiltAndroidApp { *; }
-keep class * extends androidx.activity.ComponentActivity { *; }
