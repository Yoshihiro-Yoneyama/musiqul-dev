@file:Suppress("ktlint:standard:function-naming")

package msq.musiqulapi.domain.model.collab.application

import msq.musiqulapi.domain.DomainEventId
import msq.musiqulapi.domain.model.collab.recruitment.Artist
import msq.musiqulapi.domain.model.collab.recruitment.DeadLine
import msq.musiqulapi.domain.model.collab.recruitment.Memo
import msq.musiqulapi.domain.model.collab.recruitment.Recruitment
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentId
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentName
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentStatus
import msq.musiqulapi.domain.model.collab.recruitment.RequiredInstrumentsAndCounts
import msq.musiqulapi.domain.model.collab.recruitment.SongTitle
import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.lib.IdFactory
import msq.musiqulapi.lib.NonEmptyMap
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import java.time.Instant
import java.time.temporal.ChronoUnit
import java.util.UUID

class ApplicationTest {
  private val now = Instant.parse("2026-12-05T00:00:00Z")
  private val owner = PlayerId.from(UUID.randomUUID())
  private val applicant = PlayerId.from(UUID.randomUUID())
  private val eventIds =
    object : IdFactory<DomainEventId> {
      override fun generate() = DomainEventId(UUID.randomUUID())
    }
  private val ids =
    object : IdFactory<ApplicationId> {
      override fun generate() = ApplicationId.from(UUID.randomUUID())
    }

  private fun recruitment(
    status: RecruitmentStatus = RecruitmentStatus.OPEN,
    deadline: Instant = now.plus(7, ChronoUnit.DAYS),
  ) = Recruitment.reconstruct(
    id = RecruitmentId.from(UUID.randomUUID()),
    owner = owner,
    ownerInstruments = emptyList(),
    songTitle = SongTitle("曲"),
    artist = Artist(""),
    name = RecruitmentName("コラボ"),
    genres = emptyList(),
    deadline = DeadLine(deadline),
    requiredGenerations = emptySet(),
    requiredGenders = emptySet(),
    recruitedInstruments = RequiredInstrumentsAndCounts(NonEmptyMap(mapOf(Instrument.DRUM to 1))),
    memo = Memo(""),
    recruitmentStatus = status,
    deleted = false,
  )

  private fun apply(
    recruitment: Recruitment = recruitment(),
    by: PlayerId = applicant,
    instrument: Instrument = Instrument.DRUM,
  ) = Application.apply(eventIds, ids, recruitment, by, instrument, now)

  @Test
  fun 募集中で締め切り前の募集に募集している楽器で応募すると承認待ちになる() {
    val application = apply().getOrNull()!!
    assertEquals(ApplicationStatus.PENDING, application.status)
    assertTrue(application.occurredEvents.single() is ApplicationSubmittedEvent)
  }

  @Test
  fun 締め切った募集や締め切りが過ぎた募集には応募できない() {
    assertEquals(
      ApplyError.RecruitmentNotOpen,
      apply(recruitment(status = RecruitmentStatus.CLOSE)).leftOrNull(),
    )
    assertEquals(ApplyError.RecruitmentNotOpen, apply(recruitment(deadline = now)).leftOrNull())
  }

  @Test
  fun 自分の募集と募集していない楽器には応募できない() {
    assertEquals(ApplyError.OwnRecruitment, apply(by = owner).leftOrNull())
    assertEquals(
      ApplyError.InstrumentNotRecruited,
      apply(instrument = Instrument.VIOLIN).leftOrNull(),
    )
  }

  @Test
  fun 取り消せるのは応募した本人の承認待ちの応募だけ() {
    val application = apply().getOrNull()!!
    assertEquals(CancelApplicationError.NotFound, application.cancel(eventIds, owner).leftOrNull())

    val approved =
      Application.reconstruct(
        application.id,
        application.recruitmentId,
        applicant,
        Instrument.DRUM,
        ApplicationStatus.APPROVED,
        now,
      )
    assertEquals(
      CancelApplicationError.NotPending,
      approved.cancel(eventIds, applicant).leftOrNull(),
    )

    val cancelled = application.cancel(eventIds, applicant).getOrNull()!!
    assertEquals(ApplicationStatus.CANCELLED, cancelled.status)
    assertTrue(cancelled.occurredEvents.single() is ApplicationCancelledEvent)
  }
}
