package com.hidechat.app.data.model

data class User(
    val id: String = "",
    val name: String = "",
    val username: String = "",
    val avatar: String = "",
    val status: String = "",
    val isOnline: Boolean = false,
    val lastSeen: Long = System.currentTimeMillis()
)
