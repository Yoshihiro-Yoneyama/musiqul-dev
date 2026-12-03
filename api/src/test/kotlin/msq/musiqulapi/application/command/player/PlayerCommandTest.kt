@file:Suppress("ktlint:standard:function-naming")

package msq.musiqulapi.application.command.player

import msq.musiqulapi.DatabaseTest
import msq.musiqulapi.application.query.player.MyProfileQueryService
import msq.musiqulapi.domain.model.player.LoginIdentity
import msq.musiqulapi.domain.model.util.Instrument
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertThrows
import org.springframework.beans.factory.annotation.Autowired
import java.time.Year
import java.util.UUID

class PlayerCommandTest : DatabaseTest() {
  @Autowired lateinit var signInService: SignInService

  @Autowired lateinit var registerProfileService: RegisterProfileService

  @Autowired lateinit var myProfileQueryService: MyProfileQueryService

  private fun identity() = LoginIdentity("firebase", UUID.randomUUID().toString())

  private fun input(
    playerId: UUID,
    name: String = "よしひろ",
    birthYear: Int = 1995,
    instruments: List<Instrument> = listOf(Instrument.GUITAR),
    introduction: String = "",
  ) = RegisterProfileInput(playerId, name, birthYear, true, instruments, introduction)

  @Test
  fun 同じIDで2回ログインすると同じplayerになり別のIDなら別のplayerになる() {
    val identity = identity()
    val first = signInService.signIn(identity)

    assertEquals(first, signInService.signIn(identity))
    assertNotEquals(first, signInService.signIn(identity()))
  }

  @Test
  fun プロフィールを登録すると読めて登録し直すと楽器も置き換わる() {
    val playerId = signInService.signIn(identity()).value
    assertNull(myProfileQueryService.find(playerId))

    registerProfileService.save(
      input(playerId, instruments = listOf(Instrument.GUITAR, Instrument.DRUM)),
    )
    registerProfileService.save(
      input(playerId, name = "よし", instruments = listOf(Instrument.VOCAL)),
    )

    val profile = myProfileQueryService.find(playerId)!!
    assertEquals("よし", profile.name.value)
    assertEquals(1995, profile.birthYear.value)
    assertEquals(setOf(Instrument.VOCAL), profile.instruments)
  }

  @Test
  fun 名前と生まれた年と楽器と自己紹介が条件に合わなければ登録できない() {
    val playerId = signInService.signIn(identity()).value
    val nextYear = Year.now().value + 1

    listOf(
      input(playerId, name = " "),
      input(playerId, name = "あ".repeat(21)),
      input(playerId, birthYear = 1899),
      input(playerId, birthYear = nextYear),
      input(playerId, instruments = emptyList()),
      input(playerId, introduction = "あ".repeat(501)),
    ).forEach { invalid ->
      assertThrows<IllegalArgumentException> { registerProfileService.save(invalid) }
    }
    assertNull(myProfileQueryService.find(playerId))
  }
}
