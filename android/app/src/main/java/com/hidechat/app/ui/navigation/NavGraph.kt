package com.hidechat.app.ui.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class AppUser(
    val id: String,
    val name: String,
    val username: String,
    val status: String,
    val isOnline: Boolean
)

data class ChatMsg(
    val id: String,
    val senderId: String,
    val text: String,
    val time: String
)

data class ChatThread(
    val id: String,
    val user: AppUser,
    val isHidden: Boolean = false,
    val messages: List<ChatMsg> = emptyList()
)

data class CallEntry(
    val id: String,
    val user: AppUser,
    val isVideo: Boolean,
    val duration: String,
    val time: String
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HideChatNavGraph() {
    var currentUser by remember {
        mutableStateOf(AppUser("me", "Alex Morgan", "alexmorgan", "Encrypted Messaging Active", true))
    }
    var isLoggedIn by remember { mutableStateOf(true) }

    val allUsers = remember {
        mutableStateListOf(
            AppUser("u1", "Sarah Connor", "sarahc", "Busy protecting the future", true),
            AppUser("u2", "David Miller", "davidm", "At the office", false),
            AppUser("u3", "Elena Rostova", "elena_r", "Traveling", true),
            AppUser("u4", "Marcus Vance", "marcusv", "Offline mode", false)
        )
    }

    val threads = remember {
        mutableStateListOf(
            ChatThread(
                id = "c1",
                user = allUsers[0],
                isHidden = false,
                messages = listOf(
                    ChatMsg("m1", "u1", "Hey Alex! Did you review the encrypted payload?", "10:42 AM"),
                    ChatMsg("m2", "me", "Yes, looking solid!", "10:44 AM")
                )
            ),
            ChatThread(
                id = "c2",
                user = allUsers[1],
                isHidden = true,
                messages = listOf(
                    ChatMsg("m3", "u2", "Secret project blueprint ready in Hide Chat.", "Yesterday")
                )
            ),
            ChatThread(
                id = "c3",
                user = allUsers[2],
                isHidden = false,
                messages = listOf(
                    ChatMsg("m4", "u3", "Confidential meet at 0900 hours.", "08:15 AM")
                )
            )
        )
    }

    val callHistory = remember {
        mutableStateListOf(
            CallEntry("call1", allUsers[0], true, "4m 12s", "Today, 09:30 AM"),
            CallEntry("call2", allUsers[1], false, "12m 05s", "Yesterday")
        )
    }

    var selectedTab by remember { mutableStateOf(0) }
    var activeThreadId by remember { mutableStateOf<String?>(null) }
    var hiddenUnlocked by remember { mutableStateOf(false) }
    var showPinDialog by remember { mutableStateOf(false) }
    var showSettingsDialog by remember { mutableStateOf(false) }
    var activeCallUser by remember { mutableStateOf<Pair<AppUser, Boolean>?>(null) }
    var profileModalUser by remember { mutableStateOf<AppUser?>(null) }

    if (!isLoggedIn) {
        AuthComposeScreen(
            existingUsernames = allUsers.map { it.username } + currentUser.username,
            onRegister = { name, username ->
                currentUser = AppUser("me_${System.currentTimeMillis()}", name, username, "Available", true)
                isLoggedIn = true
            }
        )
        return
    }

    val activeThread = threads.find { it.id == activeThreadId }

    if (activeThread != null) {
        ChatDetailComposeScreen(
            thread = activeThread,
            currentUserId = currentUser.id,
            onBack = { activeThreadId = null },
            onOpenProfile = { profileModalUser = activeThread.user },
            onSendMessage = { text ->
                val idx = threads.indexOfFirst { it.id == activeThread.id }
                if (idx >= 0) {
                    val newMsg = ChatMsg("m_${System.currentTimeMillis()}", currentUser.id, text, "Now")
                    threads[idx] = threads[idx].copy(messages = threads[idx].messages + newMsg)
                }
            },
            onToggleHide = {
                val idx = threads.indexOfFirst { it.id == activeThread.id }
                if (idx >= 0) {
                    threads[idx] = threads[idx].copy(isHidden = !threads[idx].isHidden)
                }
            },
            onDeleteThread = {
                threads.removeAll { it.id == activeThread.id }
                activeThreadId = null
            },
            onStartCall = { isVideo ->
                activeCallUser = activeThread.user to isVideo
            }
        )
    } else {
        Scaffold(
            containerColor = Color(0xFF09090B),
            topBar = {
                var menuExpanded by remember { mutableStateOf(false) }
                TopAppBar(
                    colors = TopAppBarDefaults.topAppBarColors(
                        containerColor = Color(0xFF09090B),
                        titleContentColor = Color.White
                    ),
                    title = {
                        Column {
                            Text("Hide Chat", fontWeight = FontWeight.Bold, fontSize = 19.sp)
                            Text("End-to-End Encrypted", fontSize = 11.sp, color = Color(0xFF10B981))
                        }
                    },
                    actions = {
                        IconButton(onClick = { selectedTab = 2 }) {
                            Icon(Icons.Default.Search, contentDescription = "Search", tint = Color.White)
                        }
                        Box {
                            IconButton(onClick = { menuExpanded = true }) {
                                Icon(Icons.Default.MoreVert, contentDescription = "Menu", tint = Color.White)
                            }
                            DropdownMenu(
                                expanded = menuExpanded,
                                onDismissRequest = { menuExpanded = false },
                                modifier = Modifier.background(Color(0xFF18181B))
                            ) {
                                DropdownMenuItem(
                                    text = {
                                        Text(
                                            if (hiddenUnlocked) "Lock Hidden Chats" else "Hidden Chats",
                                            color = Color.White
                                        )
                                    },
                                    leadingIcon = {
                                        Icon(Icons.Default.Lock, contentDescription = null, tint = Color(0xFF6366F1))
                                    },
                                    onClick = {
                                        menuExpanded = false
                                        if (hiddenUnlocked) hiddenUnlocked = false else showPinDialog = true
                                    }
                                )
                                DropdownMenuItem(
                                    text = { Text("App Settings", color = Color.White) },
                                    leadingIcon = {
                                        Icon(Icons.Default.Settings, contentDescription = null, tint = Color(0xFF6366F1))
                                    },
                                    onClick = {
                                        menuExpanded = false
                                        showSettingsDialog = true
                                    }
                                )
                            }
                        }
                    }
                )
            },
            bottomBar = {
                NavigationBar(containerColor = Color(0xFF09090B)) {
                    NavigationBarItem(
                        selected = selectedTab == 0,
                        onClick = { selectedTab = 0 },
                        icon = { Icon(Icons.Default.Chat, contentDescription = "Chats") },
                        label = { Text("Chats", fontSize = 11.sp) }
                    )
                    NavigationBarItem(
                        selected = selectedTab == 1,
                        onClick = { selectedTab = 1 },
                        icon = { Icon(Icons.Default.Call, contentDescription = "Calls") },
                        label = { Text("Calls", fontSize = 11.sp) }
                    )
                    NavigationBarItem(
                        selected = selectedTab == 2,
                        onClick = { selectedTab = 2 },
                        icon = { Icon(Icons.Default.Search, contentDescription = "Search") },
                        label = { Text("Search", fontSize = 11.sp) }
                    )
                    NavigationBarItem(
                        selected = selectedTab == 3,
                        onClick = { selectedTab = 3 },
                        icon = { Icon(Icons.Default.Person, contentDescription = "Profile") },
                        label = { Text("Profile", fontSize = 11.sp) }
                    )
                }
            }
        ) { padding ->
            Box(modifier = Modifier.fillMaxSize().padding(padding)) {
                when (selectedTab) {
                    0 -> {
                        val visibleThreads = threads.filter { !it.isHidden || hiddenUnlocked }
                        LazyColumn(modifier = Modifier.fillMaxSize()) {
                            if (hiddenUnlocked) {
                                item {
                                    Text(
                                        "UNLOCKED HIDDEN CHATS",
                                        color = Color(0xFF818CF8),
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Bold,
                                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
                                    )
                                }
                            }
                            items(visibleThreads, key = { it.id }) { thread ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable { activeThreadId = thread.id }
                                        .padding(horizontal = 16.dp, vertical = 12.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(48.dp)
                                            .clip(CircleShape)
                                            .background(Color(0xFF6366F1)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            thread.user.name.take(1),
                                            color = Color.White,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 18.sp
                                        )
                                    }
                                    Spacer(modifier = Modifier.width(12.dp))
                                    Column(modifier = Modifier.weight(1f)) {
                                        Row(verticalAlignment = Alignment.CenterVertically) {
                                            Text(thread.user.name, color = Color.White, fontWeight = FontWeight.SemiBold)
                                            if (thread.isHidden) {
                                                Spacer(modifier = Modifier.width(6.dp))
                                                Icon(
                                                    Icons.Default.Lock,
                                                    contentDescription = "Hidden",
                                                    tint = Color(0xFF818CF8),
                                                    modifier = Modifier.size(14.dp)
                                                )
                                            }
                                        }
                                        Text(
                                            thread.messages.lastOrNull()?.text ?: "No messages yet",
                                            color = Color.Gray,
                                            fontSize = 13.sp,
                                            maxLines = 1
                                        )
                                    }
                                    Text(
                                        thread.messages.lastOrNull()?.time ?: "",
                                        color = Color.Gray,
                                        fontSize = 11.sp
                                    )
                                }
                            }
                        }
                    }
                    1 -> {
                        LazyColumn(modifier = Modifier.fillMaxSize()) {
                            items(callHistory, key = { it.id }) { call ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(horizontal = 16.dp, vertical = 12.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(44.dp)
                                            .clip(CircleShape)
                                            .background(Color(0xFF27272A)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(call.user.name.take(1), color = Color.White, fontWeight = FontWeight.Bold)
                                    }
                                    Spacer(modifier = Modifier.width(12.dp))
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(call.user.name, color = Color.White, fontWeight = FontWeight.SemiBold)
                                        Text("${call.time} • ${call.duration}", color = Color.Gray, fontSize = 12.sp)
                                    }
                                    IconButton(onClick = { activeCallUser = call.user to call.isVideo }) {
                                        Icon(
                                            if (call.isVideo) Icons.Default.Videocam else Icons.Default.Call,
                                            contentDescription = "Call",
                                            tint = Color(0xFF6366F1)
                                        )
                                    }
                                }
                            }
                        }
                    }
                    2 -> {
                        var query by remember { mutableStateOf("") }
                        val filtered = allUsers.filter {
                            it.username.contains(query.trim().removePrefix("@"), ignoreCase = true) ||
                                it.name.contains(query.trim(), ignoreCase = true)
                        }
                        Column(modifier = Modifier.fillMaxSize().padding(16.dp)) {
                            OutlinedTextField(
                                value = query,
                                onValueChange = { query = it },
                                label = { Text("Search exact @username") },
                                modifier = Modifier.fillMaxWidth(),
                                singleLine = true
                            )
                            Spacer(modifier = Modifier.height(12.dp))
                            LazyColumn {
                                items(filtered, key = { it.id }) { user ->
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .padding(vertical = 8.dp),
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Column(modifier = Modifier.weight(1f)) {
                                            Text(user.name, color = Color.White, fontWeight = FontWeight.SemiBold)
                                            Text("@${user.username}", color = Color(0xFF818CF8), fontSize = 12.sp)
                                        }
                                        Button(onClick = {
                                            val existing = threads.find { it.user.id == user.id }
                                            if (existing != null) {
                                                activeThreadId = existing.id
                                            } else {
                                                val newId = "c_${System.currentTimeMillis()}"
                                                threads.add(0, ChatThread(newId, user))
                                                activeThreadId = newId
                                            }
                                        }) {
                                            Text("Chat")
                                        }
                                    }
                                }
                            }
                        }
                    }
                    3 -> {
                        Column(
                            modifier = Modifier.fillMaxSize().padding(24.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(84.dp)
                                    .clip(CircleShape)
                                    .background(Color(0xFF6366F1)),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(currentUser.name.take(1), color = Color.White, fontSize = 32.sp, fontWeight = FontWeight.Bold)
                            }
                            Spacer(modifier = Modifier.height(12.dp))
                            Text(currentUser.name, color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                            Text("@${currentUser.username}", color = Color(0xFF818CF8), fontSize = 14.sp)
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(currentUser.status, color = Color.Gray, fontSize = 13.sp)
                            Spacer(modifier = Modifier.height(24.dp))
                            OutlinedButton(onClick = { isLoggedIn = false }) {
                                Text("Switch / Create Account")
                            }
                        }
                    }
                }
            }
        }
    }

    if (showPinDialog) {
        var pinInput by remember { mutableStateOf("") }
        var pinError by remember { mutableStateOf(false) }
        AlertDialog(
            onDismissRequest = { showPinDialog = false },
            title = { Text("Enter Hidden Chat PIN") },
            text = {
                Column {
                    Text("Default PIN is 1234", fontSize = 12.sp, color = Color.Gray)
                    Spacer(modifier = Modifier.height(8.dp))
                    OutlinedTextField(
                        value = pinInput,
                        onValueChange = {
                            pinInput = it
                            pinError = false
                        },
                        visualTransformation = PasswordVisualTransformation(),
                        singleLine = true,
                        label = { Text("4-digit PIN") }
                    )
                    if (pinError) {
                        Text("Incorrect PIN. Try 1234.", color = Color.Red, fontSize = 12.sp)
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = {
                    if (pinInput == "1234") {
                        hiddenUnlocked = true
                        showPinDialog = false
                    } else {
                        pinError = true
                    }
                }) { Text("Unlock") }
            },
            dismissButton = {
                TextButton(onClick = { showPinDialog = false }) { Text("Cancel") }
            }
        )
    }

    if (showSettingsDialog) {
        var pushEnabled by remember { mutableStateOf(true) }
        var bioEnabled by remember { mutableStateOf(true) }
        AlertDialog(
            onDismissRequest = { showSettingsDialog = false },
            title = { Text("Hide Chat Settings") },
            text = {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Push Notifications", fontSize = 14.sp)
                        Switch(checked = pushEnabled, onCheckedChange = { pushEnabled = it })
                    }
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Biometric Lock", fontSize = 14.sp)
                        Switch(checked = bioEnabled, onCheckedChange = { bioEnabled = it })
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showSettingsDialog = false }) { Text("Save") }
            }
        )
    }

    profileModalUser?.let { user ->
        AlertDialog(
            onDismissRequest = { profileModalUser = null },
            title = { Text(user.name) },
            text = {
                Column {
                    Text("@${user.username}", color = Color(0xFF818CF8), fontWeight = FontWeight.Medium)
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(user.status, color = Color.Gray)
                    Spacer(modifier = Modifier.height(8.dp))
                    Text("End-to-End Encrypted Contact", color = Color(0xFF10B981), fontSize = 12.sp)
                }
            },
            confirmButton = {
                TextButton(onClick = { profileModalUser = null }) { Text("Close") }
            }
        )
    }

    activeCallUser?.let { (user, isVideo) ->
        AlertDialog(
            onDismissRequest = { activeCallUser = null },
            title = { Text(if (isVideo) "WebRTC Video Call" else "WebRTC Voice Call") },
            text = { Text("Connected securely with ${user.name} (@${user.username})") },
            confirmButton = {
                Button(
                    colors = ButtonDefaults.buttonColors(containerColor = Color.Red),
                    onClick = {
                        callHistory.add(0, CallEntry("c_${System.currentTimeMillis()}", user, isVideo, "0m 15s", "Just now"))
                        activeCallUser = null
                    }
                ) {
                    Text("End Call", color = Color.White)
                }
            }
        )
    }
}

@Composable
fun AuthComposeScreen(
    existingUsernames: List<String>,
    onRegister: (String, String) -> Unit
) {
    var name by remember { mutableStateOf("") }
    var username by remember { mutableStateOf("") }
    val cleanUsername = username.trim().lowercase()
    val isDuplicate = cleanUsername.isNotEmpty() && existingUsernames.any { it.equals(cleanUsername, ignoreCase = true) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(0xFF09090B))
            .padding(24.dp),
        verticalArrangement = Arrangement.Center
    ) {
        Text("Create Account", color = Color.White, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(16.dp))
        OutlinedTextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("Full Name") },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        Spacer(modifier = Modifier.height(12.dp))
        OutlinedTextField(
            value = username,
            onValueChange = { username = it },
            label = { Text("Unique Username") },
            isError = isDuplicate,
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        if (isDuplicate) {
            Text("Username @$cleanUsername is already taken!", color = Color.Red, fontSize = 12.sp)
        }
        Spacer(modifier = Modifier.height(20.dp))
        Button(
            onClick = { onRegister(name.trim(), cleanUsername) },
            enabled = name.isNotBlank() && cleanUsername.length >= 3 && !isDuplicate,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Start Messaging Securely")
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ChatDetailComposeScreen(
    thread: ChatThread,
    currentUserId: String,
    onBack: () -> Unit,
    onOpenProfile: () -> Unit,
    onSendMessage: (String) -> Unit,
    onToggleHide: () -> Unit,
    onDeleteThread: () -> Unit,
    onStartCall: (Boolean) -> Unit
) {
    var inputText by remember { mutableStateOf("") }
    var menuExpanded by remember { mutableStateOf(false) }

    Scaffold(
        containerColor = Color(0xFF09090B),
        topBar = {
            TopAppBar(
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = Color(0xFF09090B),
                    titleContentColor = Color.White
                ),
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Color.White)
                    }
                },
                title = {
                    Column(modifier = Modifier.clickable { onOpenProfile() }) {
                        Text(thread.user.name, fontSize = 16.sp, fontWeight = FontWeight.Bold)
                        Text("@${thread.user.username}", fontSize = 11.sp, color = Color(0xFF818CF8))
                    }
                },
                actions = {
                    IconButton(onClick = { onStartCall(false) }) {
                        Icon(Icons.Default.Call, contentDescription = "Voice Call", tint = Color.White)
                    }
                    IconButton(onClick = { onStartCall(true) }) {
                        Icon(Icons.Default.Videocam, contentDescription = "Video Call", tint = Color.White)
                    }
                    Box {
                        IconButton(onClick = { menuExpanded = true }) {
                            Icon(Icons.Default.MoreVert, contentDescription = "More", tint = Color.White)
                        }
                        DropdownMenu(
                            expanded = menuExpanded,
                            onDismissRequest = { menuExpanded = false },
                            modifier = Modifier.background(Color(0xFF18181B))
                        ) {
                            DropdownMenuItem(
                                text = { Text("View Contact Profile", color = Color.White) },
                                onClick = {
                                    menuExpanded = false
                                    onOpenProfile()
                                }
                            )
                            DropdownMenuItem(
                                text = { Text(if (thread.isHidden) "Unhide Chat" else "Hide Chat", color = Color.White) },
                                onClick = {
                                    menuExpanded = false
                                    onToggleHide()
                                }
                            )
                            DropdownMenuItem(
                                text = { Text("Delete Chat", color = Color.Red) },
                                onClick = {
                                    menuExpanded = false
                                    onDeleteThread()
                                }
                            )
                        }
                    }
                }
            )
        }
    ) { padding ->
        Column(modifier = Modifier.fillMaxSize().padding(padding)) {
            LazyColumn(
                modifier = Modifier.weight(1f).fillMaxWidth().padding(horizontal = 12.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                items(thread.messages, key = { it.id }) { msg ->
                    val isMe = msg.senderId == currentUserId
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = if (isMe) Arrangement.End else Arrangement.Start
                    ) {
                        Surface(
                            color = if (isMe) Color(0xFF6366F1) else Color(0xFF18181B),
                            shape = RoundedCornerShape(16.dp)
                        ) {
                            Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
                                Text(msg.text, color = Color.White, fontSize = 14.sp)
                                Text(msg.time, color = Color.LightGray, fontSize = 10.sp)
                            }
                        }
                    }
                }
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(Color(0xFF18181B))
                    .padding(horizontal = 10.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    placeholder = { Text("Type a message...") },
                    modifier = Modifier.weight(1f),
                    singleLine = true
                )
                Spacer(modifier = Modifier.width(8.dp))
                IconButton(
                    onClick = {
                        if (inputText.isNotBlank()) {
                            onSendMessage(inputText.trim())
                            inputText = ""
                        }
                    }
                ) {
                    Icon(Icons.Default.Send, contentDescription = "Send", tint = Color(0xFF6366F1))
                }
            }
        }
    }
}
