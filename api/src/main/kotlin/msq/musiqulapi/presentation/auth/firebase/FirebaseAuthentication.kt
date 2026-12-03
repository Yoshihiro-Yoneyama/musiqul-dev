package msq.musiqulapi.presentation.auth.firebase

import msq.musiqulapi.application.command.player.SignInService
import msq.musiqulapi.domain.model.player.LoginIdentity
import org.springframework.core.io.buffer.DataBufferUtils
import org.springframework.security.authentication.AbstractAuthenticationToken
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.authentication.ReactiveAuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.Authentication
import org.springframework.security.core.authority.SimpleGrantedAuthority
import org.springframework.security.web.server.authentication.ServerAuthenticationConverter
import org.springframework.web.server.ServerWebExchange
import reactor.core.publisher.Mono
import reactor.core.scheduler.Schedulers
import tools.jackson.databind.json.JsonMapper

data class FirebaseLoginRequest(val idToken: String)

class FirebaseIdTokenAuthenticationToken(val idToken: String) : AbstractAuthenticationToken(null) {
  override fun getCredentials(): Any = idToken

  override fun getPrincipal(): Any? = null
}

class FirebaseAuthenticationConverter(private val objectMapper: JsonMapper) :
  ServerAuthenticationConverter {
  override fun convert(exchange: ServerWebExchange): Mono<Authentication> = DataBufferUtils
    .join(exchange.request.body)
    .map { buffer ->
      val bytes = ByteArray(buffer.readableByteCount())
      buffer.read(bytes)
      DataBufferUtils.release(buffer)
      val request =
        runCatching { objectMapper.readValue(bytes, FirebaseLoginRequest::class.java) }.getOrNull()
          ?: throw BadCredentialsException("Invalid request body")
      FirebaseIdTokenAuthenticationToken(request.idToken)
    }
}

/** principal は、メールアドレスのログインと同じく player_id にする */
class FirebaseAuthenticationManager(
  private val verifier: FirebaseIdTokenVerifier,
  private val signInService: SignInService,
) : ReactiveAuthenticationManager {
  override fun authenticate(authentication: Authentication): Mono<Authentication> {
    val token =
      authentication as? FirebaseIdTokenAuthenticationToken ?: return Mono.empty()
    return verifier
      .verifyAndGetUid(token.idToken)
      .publishOn(Schedulers.boundedElastic())
      .map { uid ->
        val playerId = signInService.signIn(LoginIdentity(PROVIDER, uid))
        UsernamePasswordAuthenticationToken(
          playerId.value.toString(),
          null,
          listOf(SimpleGrantedAuthority("ROLE_USER")),
        )
      }
  }

  companion object {
    const val PROVIDER = "firebase"
  }
}
