package msq.musiqulapi.presentation.auth

import java.security.Principal
import java.util.UUID

/** ログインの処理（FirebaseAuthenticationManager）は principal の名前に player_id を入れる */
fun Principal.playerId(): UUID = UUID.fromString(name)
