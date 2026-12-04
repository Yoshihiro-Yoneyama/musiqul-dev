package msq.musiqulapi.application.command.collab.application

import arrow.core.Either
import arrow.core.left
import arrow.core.raise.either
import arrow.core.raise.ensure
import msq.musiqulapi.domain.DomainEventId
import msq.musiqulapi.domain.model.collab.application.Application
import msq.musiqulapi.domain.model.collab.application.ApplicationId
import msq.musiqulapi.domain.model.collab.application.ApplicationRepository
import msq.musiqulapi.domain.model.collab.application.ApplyError
import msq.musiqulapi.domain.model.collab.application.CancelApplicationError
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentId
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentRepository
import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.lib.IdFactory
import org.springframework.context.ApplicationEventPublisher
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.Clock
import java.util.UUID

@Service
@Transactional
class ApplicationCommandService(
  private val domainEventIdFactory: IdFactory<DomainEventId>,
  private val applicationIdFactory: IdFactory<ApplicationId>,
  private val recruitmentRepository: RecruitmentRepository,
  private val applicationRepository: ApplicationRepository,
  private val eventPublisher: ApplicationEventPublisher,
  private val clock: Clock,
) {
  fun apply(
    recruitmentId: UUID,
    applicant: UUID,
    instrument: Instrument,
  ): Either<ApplyError, UUID> = either {
    val recruitment =
      recruitmentRepository.findById(RecruitmentId.from(recruitmentId)).getOrNull()
        ?: raise(ApplyError.RecruitmentNotFound)
    val player = PlayerId.from(applicant)
    ensure(
      !applicationRepository.existsPendingOrApproved(recruitment.id, player),
    ) { ApplyError.AlreadyApplied }
    val application =
      Application
        .apply(
          domainEventIdFactory,
          applicationIdFactory,
          recruitment,
          player,
          instrument,
          clock.instant(),
        ).bind()
    ensure(applicationRepository.insert(application)) { ApplyError.AlreadyApplied }
    application.occurredEvents.forEach(eventPublisher::publishEvent)
    application.id.value
  }

  fun cancel(applicationId: UUID, by: UUID): Either<CancelApplicationError, Unit> {
    val application =
      applicationRepository.findById(ApplicationId.from(applicationId))
        ?: return CancelApplicationError.NotFound.left()
    return application.cancel(domainEventIdFactory, PlayerId.from(by)).map { cancelled ->
      applicationRepository.save(cancelled)
      cancelled.occurredEvents.forEach(eventPublisher::publishEvent)
    }
  }
}
