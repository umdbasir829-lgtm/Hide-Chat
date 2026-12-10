package com.hidechat.app.data.repository

import com.google.firebase.firestore.FirebaseFirestore
import kotlinx.coroutines.tasks.await
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class UserRepository @Inject constructor(
    private val firestore: FirebaseFirestore
) {
    suspend fun isUsernameAvailable(username: String): Boolean {
        val clean = username.trim().lowercase()
        val doc = firestore.collection("usernames").document(clean).get().await()
        return !doc.exists()
    }

    suspend fun registerUsername(userId: String, username: String) {
        val clean = username.trim().lowercase()
        firestore.runTransaction { transaction ->
            val usernameRef = firestore.collection("usernames").document(clean)
            val snapshot = transaction.get(usernameRef)
            if (snapshot.exists()) {
                throw IllegalStateException("Username already taken")
            }
            transaction.set(usernameRef, mapOf("userId" to userId))
        }.await()
    }
}
