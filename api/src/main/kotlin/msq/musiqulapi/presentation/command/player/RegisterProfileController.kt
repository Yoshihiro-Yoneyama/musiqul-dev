package msq.musiqulapi.presentation.command.player

import msq.musiqulapi.application.command.player.RegisterProfileInput
import msq.musiqulapi.application.command.player.RegisterProfileService
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.presentation.auth.playerId
import org.springframework.http.HttpStatus
import org.springframework.web.bind.annotation.PutMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.ResponseStatus
import org.springframework.web.bind.annotation.RestController
import java.security.Principal
import java.util.UUID

@RestController
class RegisterProfileController(private val service: RegisterProfileService) {
  @PutMapping("/api/me/profile")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  fun register(@RequestBody request: RegisterProfileRequest, principal: Principal) {
    service.save(
      RegisterProfileInput(
        playerId = principal.playerId(),
        name = request.name,
        birthYear = request.birthYear,
        birthYearPublic = request.birthYearPublic,
        instruments = request.instruments,
        introduction = request.introduction,
      ),
    )
  }
}

data class RegisterProfileRequest(
  val name: String,
  val birthYear: Int,
  val birthYearPublic: Boolean,
  val instruments: List<Instrument>,
  val introduction: String = "",
)
