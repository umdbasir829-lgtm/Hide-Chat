package com.hidechat.app.data.model

import com.google.firebase.Timestamp

data class Message(
    val id: String = "",
    val senderId: String = "",
    val recipientId: String = "",
    val content: String = "",
    val type: String = "text",
    val mediaUrl: String? = null,
    val duration: Int? = null,
    val fileName: String? = null,
    val timestamp: Timestamp = Timestamp.now(),
    val isRead: Boolean = false,
    val isDelivered: Boolean = false,
    val isForwarded: Boolean = false
)
