@file:Suppress("ktlint:standard:function-naming")

package msq.musiqulapi.application.command.collab.application

import msq.musiqulapi.DatabaseTest
import msq.musiqulapi.application.command.collab.recruit.RecruitCommandInput
import msq.musiqulapi.application.command.collab.recruit.RecruitCommandInput.InstrumentType
import msq.musiqulapi.application.command.collab.recruit.RecruitCommandService
import msq.musiqulapi.application.query.colab.application.MyApplicationStatus
import msq.musiqulapi.application.query.colab.application.MyApplicationsQueryService
import msq.musiqulapi.application.query.colab.collab_for_search.CollabForSearchProjector
import msq.musiqulapi.application.query.colab.collab_for_search.SearchRecruitmentsQueryService
import msq.musiqulapi.domain.DomainEventId
import msq.musiqulapi.domain.model.collab.application.ApplyError
import msq.musiqulapi.domain.model.collab.application.CancelApplicationError
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentClosedEvent
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentId
import msq.musiqulapi.domain.model.util.Instrument
import org.jooq.DSLContext
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import java.time.Instant
import java.time.temporal.ChronoUnit
import java.util.UUID

class ApplicationCommandServiceTest : DatabaseTest() {
  @Autowired lateinit var sut: ApplicationCommandService

  @Autowired lateinit var recruitCommandService: RecruitCommandService

  @Autowired lateinit var myApplications: MyApplicationsQueryService

  @Autowired lateinit var searchRecruitments: SearchRecruitmentsQueryService

  @Autowired lateinit var projector: CollabForSearchProjector

  @Autowired lateinit var dsl: DSLContext

  private fun newPlayer(): UUID = UUID.randomUUID().also {
    dsl.execute("insert into musiqul_command.player (player_id) values (?)", it)
  }

  private fun recruit(owner: UUID): UUID = recruitCommandService
    .recruit(
      RecruitCommandInput(
        owner = owner,
        ownerInstruments = emptyList(),
        songTitle = "曲",
        artist = "アーティスト",
        name = "コラボ",
        genre = emptyList(),
        deadline = Instant.now().plus(7, ChronoUnit.DAYS),
        generations = emptySet(),
        requiredGenders = emptySet(),
        recruitedInstruments = mapOf(InstrumentType.DRUM to 2),
        memo = "",
      ),
    ).id

  @Test
  fun 応募すると自分の応募の一覧に承認待ちで出て募集の一覧では応募済みになる() {
    val owner = newPlayer()
    val applicant = newPlayer()
    val recruitment = recruit(owner)

    val id = sut.apply(recruitment, applicant, Instrument.DRUM).getOrNull()!!

    val item = myApplications.list(applicant).single()
    assertEquals(id, item.id)
    assertEquals(MyApplicationStatus.PENDING, item.status)
    assertEquals("コラボ", item.name)
    assertEquals(Instrument.DRUM, item.instrument)
    assertNull(item.ownerName)
    assertTrue(searchRecruitments.findOpenNow(recruitment, applicant)!!.applied)
    assertFalse(searchRecruitments.findOpenNow(recruitment, applicant)!!.mine)
    assertTrue(searchRecruitments.findOpenNow(recruitment, owner)!!.mine)
  }

  @Test
  fun 同じ募集に2回は応募できず自分の募集や募集していない楽器にも応募できない() {
    val owner = newPlayer()
    val applicant = newPlayer()
    val recruitment = recruit(owner)
    sut.apply(recruitment, applicant, Instrument.DRUM)

    assertEquals(
      ApplyError.AlreadyApplied,
      sut.apply(recruitment, applicant, Instrument.DRUM).leftOrNull(),
    )
    assertEquals(
      ApplyError.OwnRecruitment,
      sut.apply(recruitment, owner, Instrument.DRUM).leftOrNull(),
    )
    assertEquals(
      ApplyError.InstrumentNotRecruited,
      sut.apply(recruitment, newPlayer(), Instrument.VIOLIN).leftOrNull(),
    )
    assertEquals(
      ApplyError.RecruitmentNotFound,
      sut.apply(UUID.randomUUID(), applicant, Instrument.DRUM).leftOrNull(),
    )
  }

  @Test
  fun 取り消すと一覧から消えてもう一度応募でき他人の応募は取り消せない() {
    val recruitment = recruit(newPlayer())
    val applicant = newPlayer()
    val id = sut.apply(recruitment, applicant, Instrument.DRUM).getOrNull()!!

    assertEquals(CancelApplicationError.NotFound, sut.cancel(id, newPlayer()).leftOrNull())
    assertNull(sut.cancel(id, applicant).leftOrNull())
    assertTrue(myApplications.list(applicant).isEmpty())
    assertFalse(searchRecruitments.findOpenNow(recruitment, applicant)!!.applied)
    assertNull(sut.apply(recruitment, applicant, Instrument.DRUM).leftOrNull())
  }

  @Test
  fun 締め切った募集の応募は終了になり応募できない() {
    val recruitment = recruit(newPlayer())
    val applicant = newPlayer()
    sut.apply(recruitment, applicant, Instrument.DRUM)
    projector.on(
      RecruitmentClosedEvent(DomainEventId(UUID.randomUUID()), RecruitmentId.from(recruitment)),
    )
    dsl.execute(
      "update musiqul_command.recruitment set status = 'CLOSE' where recruitment_id = ?",
      recruitment,
    )

    assertEquals(MyApplicationStatus.ENDED, myApplications.list(applicant).single().status)
    assertEquals(
      ApplyError.RecruitmentNotOpen,
      sut.apply(recruitment, newPlayer(), Instrument.DRUM).leftOrNull(),
    )
  }
}
