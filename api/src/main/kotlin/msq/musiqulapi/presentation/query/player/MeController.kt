package msq.musiqulapi.presentation.query.player

import msq.musiqulapi.application.query.player.MyProfileQueryService
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.presentation.auth.playerId
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.security.Principal
import java.util.UUID

@RestController
class MeController(private val queryService: MyProfileQueryService) {
  @GetMapping("/api/me")
  fun me(principal: Principal): MeResponse {
    val playerId = principal.playerId()
    val profile = queryService.find(playerId)
    return MeResponse(
      playerId = playerId,
      profile =
      profile?.let {
        MeResponse.Profile(
          name = it.name.value,
          birthYear = it.birthYear.value,
          birthYearPublic = it.birthYearPublic,
          instruments = it.instruments.sortedBy(Instrument::ordinal),
          introduction = it.introduction.value,
        )
      },
    )
  }
}

data class MeResponse(val playerId: UUID, val profile: Profile?) {
  data class Profile(
    val name: String,
    val birthYear: Int,
    val birthYearPublic: Boolean,
    val instruments: List<Instrument>,
    val introduction: String,
  )
}
