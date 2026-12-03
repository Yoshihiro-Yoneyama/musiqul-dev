package msq.musiqulapi.application.command.player

import msq.musiqulapi.domain.model.player.LoginIdentity
import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.player.PlayerIdentityRepository
import msq.musiqulapi.lib.IdFactory
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
@Transactional
class SignInService(
  private val playerIdFactory: IdFactory<PlayerId>,
  private val identityRepository: PlayerIdentityRepository,
) {
  fun signIn(identity: LoginIdentity): PlayerId {
    identityRepository.findPlayerId(identity)?.let { return it }
    val playerId = playerIdFactory.generate()
    if (identityRepository.tryCreatePlayer(playerId, identity)) return playerId
    return checkNotNull(identityRepository.findPlayerId(identity))
  }
}
