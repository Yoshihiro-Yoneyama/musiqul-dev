@file:Suppress("ktlint:standard:function-naming")

package msq.musiqulapi.application.command.collab.recruit

import msq.musiqulapi.DatabaseTest
import msq.musiqulapi.domain.model.collab.recruitment.RecruitedEvent
import org.jooq.DSLContext
import org.jooq.impl.DSL.table
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.TestConfiguration
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Import
import org.springframework.context.event.EventListener
import java.time.Instant
import java.util.UUID

/** 募集の保存と、そのイベントを受けた処理（読み取りモデルへの書き込みなど）が 1 つのトランザクションで確定することを確かめる */
@Import(RecruitCommandTransactionTest.Config::class)
class RecruitCommandTransactionTest : DatabaseTest() {
  @Autowired lateinit var sut: RecruitCommandService

  @Autowired lateinit var dsl: DSLContext

  @Autowired lateinit var failingListener: FailingListener

  /** RecruitedEvent を受けると、fail が true のときだけ失敗する */
  class FailingListener {
    var fail = false

    @EventListener
    fun on(event: RecruitedEvent) {
      if (fail) throw IllegalStateException("イベントの処理に失敗した")
    }
  }

  @TestConfiguration
  class Config {
    @Bean
    fun failingListener() = FailingListener()
  }

  @AfterEach
  fun tearDown() {
    failingListener.fail = false
  }

  private fun input(owner: UUID) = RecruitCommandInput(
    owner = owner,
    ownerInstruments = listOf(RecruitCommandInput.InstrumentType.GUITAR),
    songTitle = "テストの曲",
    artist = "",
    name = "トランザクションのテスト",
    genre = listOf(RecruitCommandInput.MusicGenreType.ROCK),
    deadline = Instant.now().plusSeconds(3600),
    generations = setOf(RecruitCommandInput.GenerationType.TWENTIES),
    requiredGenders = emptySet(),
    recruitedInstruments = mapOf(RecruitCommandInput.InstrumentType.DRUM to 1.toShort()),
    memo = "",
  )

  private fun newPlayer(): UUID {
    val id = UUID.randomUUID()
    // player は player_account を参照する
    dsl.execute(
      "insert into musiqul_command.player_account (player_id, email, password_hash) values (?, ?, 'x')",
      id,
      "$id@example.com",
    )
    dsl.execute("insert into musiqul_command.player (player_id) values (?)", id)
    return id
  }

  private fun countRecruitments(owner: UUID) = dsl.fetchCount(
    table("musiqul_command.recruitment"),
    org.jooq.impl.DSL
      .field("owner_id")
      .eq(owner),
  )

  private fun countRows(tableName: String, recruitmentId: UUID) = dsl.fetchCount(
    table(tableName),
    org.jooq.impl.DSL
      .field("recruitment_id")
      .eq(recruitmentId),
  )

  @Test
  fun イベントの処理が成功すれば募集が保存される() {
    val owner = newPlayer()

    val output = sut.recruit(input(owner))

    assertEquals(1, countRecruitments(owner))
    assertEquals(1, countRows("musiqul_command.recruitment_recruited_instrument", output.id))
  }

  @Test
  fun イベントの処理が失敗したら募集の保存も取り消される() {
    val owner = newPlayer()
    failingListener.fail = true

    assertThrows<IllegalStateException> { sut.recruit(input(owner)) }

    assertEquals(0, countRecruitments(owner))
  }
}
