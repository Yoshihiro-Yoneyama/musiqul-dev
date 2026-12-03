package msq.musiqulapi.presentation.auth.firebase

import com.nimbusds.jose.JWSAlgorithm
import com.nimbusds.jwt.JWTParser
import com.nimbusds.jwt.PlainJWT
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.oauth2.core.DelegatingOAuth2TokenValidator
import org.springframework.security.oauth2.core.OAuth2Error
import org.springframework.security.oauth2.core.OAuth2TokenValidator
import org.springframework.security.oauth2.core.OAuth2TokenValidatorResult
import org.springframework.security.oauth2.jwt.Jwt
import org.springframework.security.oauth2.jwt.JwtException
import org.springframework.security.oauth2.jwt.JwtIssuerValidator
import org.springframework.security.oauth2.jwt.JwtTimestampValidator
import org.springframework.security.oauth2.jwt.MappedJwtClaimSetConverter
import org.springframework.security.oauth2.jwt.NimbusReactiveJwtDecoder
import org.springframework.security.oauth2.jwt.ReactiveJwtDecoder
import reactor.core.publisher.Mono

fun interface FirebaseIdTokenVerifier {
  fun verifyAndGetUid(idToken: String): Mono<String>
}

/**
 * 発行元・対象・期限・sub の確かめ方は Firebase の説明のとおり。
 * https://firebase.google.com/docs/auth/admin/verify-id-tokens#verify_id_tokens_using_a_third-party_jwt_library
 */
fun firebaseTokenValidator(projectId: String): OAuth2TokenValidator<Jwt> =
  DelegatingOAuth2TokenValidator(
    JwtTimestampValidator(),
    JwtIssuerValidator("https://securetoken.google.com/$projectId"),
    OAuth2TokenValidator { jwt ->
      val subject = jwt.subject
      if (projectId in jwt.audience.orEmpty() && !subject.isNullOrBlank() &&
        subject.length <= 128
      ) {
        OAuth2TokenValidatorResult.success()
      } else {
        OAuth2TokenValidatorResult.failure(
          OAuth2Error("invalid_token", "aud or sub is invalid", null),
        )
      }
    },
  )

class SignedFirebaseIdTokenVerifier(private val decoder: ReactiveJwtDecoder) :
  FirebaseIdTokenVerifier {
  override fun verifyAndGetUid(idToken: String): Mono<String> = decoder
    .decode(idToken)
    .map { checkNotNull(it.subject) }
    .onErrorMap(JwtException::class.java) { BadCredentialsException("Invalid ID token", it) }

  companion object {
    private const val GOOGLE_JWK_SET_URI =
      "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"

    fun forProject(projectId: String): SignedFirebaseIdTokenVerifier {
      val decoder =
        NimbusReactiveJwtDecoder
          .withJwkSetUri(GOOGLE_JWK_SET_URI)
          .jwsAlgorithm(org.springframework.security.oauth2.jose.jws.SignatureAlgorithm.RS256)
          .build()
      decoder.setJwtValidator(firebaseTokenValidator(projectId))
      return SignedFirebaseIdTokenVerifier(decoder)
    }
  }
}

/**
 * Firebase の Emulator が発行する ID トークンは署名がない（alg: none）ので、署名を確かめずに中身だけ確かめる。
 * 本物のプロジェクトで使わないよう、Emulator 専用のプロジェクト ID（demo- で始まる）のときだけ作れる
 */
class EmulatorFirebaseIdTokenVerifier(projectId: String) : FirebaseIdTokenVerifier {
  init {
    require(projectId.startsWith("demo-")) {
      "The Firebase Auth emulator can only be used with a demo- project ID"
    }
  }

  private val validator = firebaseTokenValidator(projectId)
  private val claimConverter = MappedJwtClaimSetConverter.withDefaults(emptyMap())

  override fun verifyAndGetUid(idToken: String): Mono<String> = Mono.fromCallable {
    val parsed =
      runCatching { JWTParser.parse(idToken) }.getOrNull() as? PlainJWT
        ?: throw BadCredentialsException("Invalid ID token")
    val jwt =
      Jwt
        .withTokenValue(idToken)
        .header("alg", JWSAlgorithm.NONE.name)
        .claims { it.putAll(claimConverter.convert(parsed.jwtClaimsSet.claims)!!) }
        .build()
    val result = validator.validate(jwt)
    if (result.hasErrors()) throw BadCredentialsException("Invalid ID token")
    checkNotNull(jwt.subject)
  }
}
