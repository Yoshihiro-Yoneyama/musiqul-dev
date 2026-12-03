@file:Suppress("ktlint:standard:function-naming")

package msq.musiqulapi.presentation.auth.firebase

import com.nimbusds.jose.JWSAlgorithm
import com.nimbusds.jose.JWSHeader
import com.nimbusds.jose.crypto.RSASSASigner
import com.nimbusds.jwt.JWTClaimsSet
import com.nimbusds.jwt.PlainJWT
import com.nimbusds.jwt.SignedJWT
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.oauth2.jwt.NimbusReactiveJwtDecoder
import java.security.KeyPair
import java.security.KeyPairGenerator
import java.security.interfaces.RSAPublicKey
import java.time.Instant
import java.util.Date

class FirebaseIdTokenVerifierTest {
  private val projectId = "musiqul-test"
  private val keys = rsaKeys()
  private val signed =
    SignedFirebaseIdTokenVerifier(
      NimbusReactiveJwtDecoder.withPublicKey(keys.public as RSAPublicKey).build().apply {
        setJwtValidator(firebaseTokenValidator(projectId))
      },
    )

  private fun rsaKeys(): KeyPair = KeyPairGenerator
    .getInstance("RSA")
    .apply {
      initialize(2048)
    }.generateKeyPair()

  private fun claims(
    project: String = projectId,
    issuer: String = "https://securetoken.google.com/$project",
    subject: String = "uid-1",
    expiresAt: Instant = Instant.now().plusSeconds(3600),
  ): JWTClaimsSet = JWTClaimsSet
    .Builder()
    .issuer(issuer)
    .audience(project)
    .subject(subject)
    .issueTime(Date.from(Instant.now().minusSeconds(60)))
    .expirationTime(Date.from(expiresAt))
    .build()

  private fun sign(claims: JWTClaimsSet, keyPair: KeyPair = keys): String =
    SignedJWT(JWSHeader(JWSAlgorithm.RS256), claims)
      .apply {
        sign(RSASSASigner(keyPair.private))
      }.serialize()

  private fun unsigned(claims: JWTClaimsSet): String = PlainJWT(claims).serialize()

  @Test
  fun 署名が正しく発行元と対象と期限が合えばuidを返す() {
    assertEquals("uid-1", signed.verifyAndGetUid(sign(claims())).block())
  }

  @Test
  fun 対象や発行元が別のプロジェクトのトークンは受け付けない() {
    assertThrows<BadCredentialsException> {
      signed.verifyAndGetUid(sign(claims(project = "other"))).block()
    }
    assertThrows<BadCredentialsException> {
      signed.verifyAndGetUid(sign(claims(issuer = "https://securetoken.google.com/other"))).block()
    }
  }

  @Test
  fun 期限が切れたトークンと別の鍵で署名したトークンは受け付けない() {
    assertThrows<BadCredentialsException> {
      signed.verifyAndGetUid(sign(claims(expiresAt = Instant.now().minusSeconds(3600)))).block()
    }
    assertThrows<BadCredentialsException> {
      signed
        .verifyAndGetUid(
          sign(claims(), rsaKeys()),
        ).block()
    }
  }

  @Test
  fun 本物のプロジェクトでは署名のないトークンを受け付けない() {
    assertThrows<BadCredentialsException> { signed.verifyAndGetUid(unsigned(claims())).block() }
  }

  @Test
  fun Emulatorでは署名のないトークンの中身を確かめてuidを返す() {
    val emulator = EmulatorFirebaseIdTokenVerifier("demo-musiqul")
    assertEquals(
      "uid-1",
      emulator.verifyAndGetUid(unsigned(claims(project = "demo-musiqul"))).block(),
    )
    assertThrows<BadCredentialsException> {
      emulator.verifyAndGetUid(unsigned(claims(project = "demo-other"))).block()
    }
    assertThrows<BadCredentialsException> { emulator.verifyAndGetUid("not-a-token").block() }
  }

  @Test
  fun Emulatorはdemoで始まるプロジェクトIDでしか使えない() {
    assertThrows<IllegalArgumentException> { EmulatorFirebaseIdTokenVerifier(projectId) }
  }
}
