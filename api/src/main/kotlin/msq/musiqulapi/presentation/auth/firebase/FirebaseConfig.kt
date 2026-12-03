package msq.musiqulapi.presentation.auth.firebase

import org.springframework.boot.context.properties.ConfigurationProperties
import org.springframework.boot.context.properties.EnableConfigurationProperties
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

@ConfigurationProperties("musiqul.firebase")
data class FirebaseProperties(val projectId: String, val authEmulator: Boolean = false)

@Configuration
@EnableConfigurationProperties(FirebaseProperties::class)
class FirebaseConfig {
  @Bean
  fun firebaseIdTokenVerifier(properties: FirebaseProperties): FirebaseIdTokenVerifier =
    if (properties.authEmulator) {
      EmulatorFirebaseIdTokenVerifier(properties.projectId)
    } else {
      SignedFirebaseIdTokenVerifier.forProject(properties.projectId)
    }
}
