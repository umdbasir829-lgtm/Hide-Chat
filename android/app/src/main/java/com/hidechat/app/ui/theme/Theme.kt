package com.hidechat.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val DarkColorScheme = darkColorScheme(
    primary = androidx.compose.ui.graphics.Color(0xFF6366F1),
    secondary = androidx.compose.ui.graphics.Color(0xFF10B981),
    background = androidx.compose.ui.graphics.Color(0xFF09090B)
)

@Composable
fun HideChatTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = DarkColorScheme,
        content = content
    )
}
