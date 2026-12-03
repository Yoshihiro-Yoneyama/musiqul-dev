package msq.musiqulapi.application.query.player

import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.player.PlayerProfile
import msq.musiqulapi.domain.model.player.PlayerProfileRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID

@Service
@Transactional(readOnly = true)
class MyProfileQueryService(private val repository: PlayerProfileRepository) {
  fun find(playerId: UUID): PlayerProfile? = repository.find(PlayerId.from(playerId))
}
