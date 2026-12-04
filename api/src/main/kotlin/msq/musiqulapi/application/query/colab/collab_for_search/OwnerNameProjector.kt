package msq.musiqulapi.application.query.colab.collab_for_search

import msq.musiqulapi.domain.model.player.PlayerProfileSavedEvent
import org.springframework.context.event.EventListener
import org.springframework.stereotype.Component

@Component
class OwnerNameProjector(val repository: CollabForSearchQueryRepository) {
  @EventListener
  fun on(event: PlayerProfileSavedEvent) {
    repository.saveOwnerName(event.playerId.value, event.name.value)
  }
}
