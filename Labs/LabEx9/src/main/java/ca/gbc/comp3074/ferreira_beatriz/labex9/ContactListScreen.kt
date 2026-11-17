package ca.gbc.comp3074.ferreira_beatriz.labex9

import androidx.compose.foundation.clickable
import ca.gbc.comp3074.ferreira_beatriz.labex9.model.User
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import ca.gbc.comp3074.ferreira_beatriz.labex9.network.RetrofitInstance
import kotlinx.coroutines.CancellationException

sealed interface UsersUiState {
    data object Loading : UsersUiState
    data class Success(val users: List<User>) : UsersUiState
    data class Error(val message: String) : UsersUiState
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun ContactListScreen(onContactClick: (Int) -> Unit) {
    var uiState by remember {
        mutableStateOf<UsersUiState>(UsersUiState.Loading)
    }

    LaunchedEffect(Unit) {
        uiState = try {
            UsersUiState.Success(RetrofitInstance.api.getUsers())
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            UsersUiState.Error(e.message ?: "Unable to load contacts.")
        }
    }

    Scaffold(
        topBar = { TopAppBar(title = { Text("Contacts") }) }
    ) { paddingValues ->
        val contentModifier = Modifier
            .fillMaxSize()
            .padding(paddingValues)

        when (val state = uiState) {
            UsersUiState.Loading -> {
                Box(contentModifier, contentAlignment = Alignment.Center) {
                    CircularProgressIndicator()
                }
            }

            is UsersUiState.Error -> {
                Box(
                    modifier = contentModifier.padding(24.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text("Error: ${state.message}")
                }
            }

            is UsersUiState.Success -> {
                LazyColumn(modifier = contentModifier) {
                    items(items = state.users, key = { it.id }) { user ->
                        ContactRow(
                            user = user,
                            onClick = { onContactClick(user.id) }
                        )
                    }
                }
            }
        }
    }
}


@Composable
fun ContactRow(
    user: User,
    onClick: () -> Unit
) {
    ListItem(
        headlineContent = {
            Text(
                text = user.name,
                fontWeight = FontWeight.SemiBold
            )
        },
        supportingContent = {
            Text(user.email)
        },
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    )

    HorizontalDivider()
}
