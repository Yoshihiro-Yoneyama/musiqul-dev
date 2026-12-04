package msq.musiqulapi.infrastructure.command.collab.application

import msq.musiqulapi.domain.model.collab.application.Application
import msq.musiqulapi.domain.model.collab.application.ApplicationId
import msq.musiqulapi.domain.model.collab.application.ApplicationRepository
import msq.musiqulapi.domain.model.collab.application.ApplicationStatus
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentId
import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.util.Instrument
import nu.studer.sample.enums.ApplicationStatusType
import nu.studer.sample.enums.InstrumentType
import nu.studer.sample.tables.references.APPLICATION
import org.jooq.DSLContext
import org.jooq.impl.DSL
import org.springframework.stereotype.Repository
import java.time.ZoneOffset

@Repository
class ApplicationRepositoryImpl(private val dsl: DSLContext) : ApplicationRepository {
  override fun findById(id: ApplicationId): Application? = dsl
    .selectFrom(APPLICATION)
    .where(APPLICATION.APPLICATION_ID.eq(id.value))
    .fetchOne()
    ?.let {
      Application.reconstruct(
        id = id,
        recruitmentId = RecruitmentId.from(it.recruitmentId!!),
        applicant = PlayerId.from(it.applicantId!!),
        instrument = Instrument.valueOf(it.instrument!!.name),
        status = ApplicationStatus.valueOf(it.status!!.name),
        appliedAt = it.appliedAt!!.toInstant(),
      )
    }

  override fun existsPendingOrApproved(recruitmentId: RecruitmentId, applicant: PlayerId): Boolean =
    dsl.fetchExists(
      dsl
        .selectOne()
        .from(APPLICATION)
        .where(APPLICATION.RECRUITMENT_ID.eq(recruitmentId.value))
        .and(APPLICATION.APPLICANT_ID.eq(applicant.value))
        .and(APPLICATION.STATUS.`in`(ACTIVE_STATUSES)),
    )

  override fun insert(application: Application): Boolean = dsl
    .insertInto(APPLICATION)
    .set(APPLICATION.APPLICATION_ID, application.id.value)
    .set(APPLICATION.RECRUITMENT_ID, application.recruitmentId.value)
    .set(APPLICATION.APPLICANT_ID, application.applicant.value)
    .set(APPLICATION.INSTRUMENT, InstrumentType.valueOf(application.instrument.name))
    .set(APPLICATION.STATUS, ApplicationStatusType.valueOf(application.status.name))
    .set(APPLICATION.APPLIED_AT, application.appliedAt.atOffset(ZoneOffset.UTC))
    // 部分一意インデックス application_active_uq にぶつかってもエラーにせず、トランザクションを続けられるようにする
    .onConflictDoNothing()
    .execute() == 1

  override fun save(application: Application) {
    dsl
      .update(APPLICATION)
      .set(APPLICATION.STATUS, ApplicationStatusType.valueOf(application.status.name))
      .set(APPLICATION.UPDATED_AT, DSL.currentLocalDateTime())
      .where(APPLICATION.APPLICATION_ID.eq(application.id.value))
      .execute()
  }

  companion object {
    private val ACTIVE_STATUSES =
      listOf(ApplicationStatusType.PENDING, ApplicationStatusType.APPROVED)
  }
}
