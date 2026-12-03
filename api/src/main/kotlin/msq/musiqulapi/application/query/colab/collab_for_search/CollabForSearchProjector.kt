package msq.musiqulapi.application.query.colab.collab_for_search

import msq.musiqulapi.domain.model.collab.recruitment.RecruitedEvent
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentClosedEvent
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentEditedEvent
import org.springframework.context.event.EventListener
import org.springframework.stereotype.Component

@Component
class CollabForSearchProjector(val repository: CollabForSearchQueryRepository) {
  @EventListener
  fun on(event: RecruitedEvent) {
    repository.insertOpen(
      event.id.value,
      event.owner.value,
      EditableRecruitmentFields.of(
        event.name,
        event.songTitle,
        event.artist,
        event.genres,
        event.ownerInstruments,
        event.recruitedInstruments,
        event.requiredGenerations,
        event.requiredGenders,
        event.deadline,
        event.memo,
      ),
    )
  }

  @EventListener
  fun on(event: RecruitmentEditedEvent) {
    repository.updateEditableFields(
      event.id.value,
      EditableRecruitmentFields.of(
        event.name,
        event.songTitle,
        event.artist,
        event.genres,
        event.ownerInstruments,
        event.recruitedInstruments,
        event.requiredGenerations,
        event.requiredGenders,
        event.deadline,
        event.memo,
      ),
    )
  }

  @EventListener
  fun on(event: RecruitmentClosedEvent) {
    repository.close(event.id.value)
  }
}
