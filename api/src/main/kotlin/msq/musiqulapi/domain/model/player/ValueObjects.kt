package msq.musiqulapi.domain.model.player

import java.time.Year
import java.util.*

@JvmInline
value class PlayerId private constructor(val value: UUID) {
  companion object {
    fun from(id: UUID): PlayerId = PlayerId(id)
  }
}

@JvmInline
value class PlayerName(val value: String) {
  companion object {
    const val MAX_LENGTH = 20
  }

  init {
    require(value.isNotBlank()) { "Player name must not be blank" }
    require(value.length <= MAX_LENGTH) { "Player name must be $MAX_LENGTH characters or less" }
  }
}

/** 生年月日は個人情報なので持たず、年代を出すための生まれた年だけを持つ */
@JvmInline
value class BirthYear private constructor(val value: Int) {
  companion object {
    const val MIN = 1900

    fun of(value: Int, currentYear: Year): BirthYear {
      require(
        value in MIN..currentYear.value,
      ) { "Birth year must be between $MIN and $currentYear" }
      return BirthYear(value)
    }

    fun reconstruct(value: Int): BirthYear = BirthYear(value)
  }
}

@JvmInline
value class Introduction(val value: String) {
  companion object {
    const val MAX_LENGTH = 500
  }

  init {
    require(value.length <= MAX_LENGTH) { "Introduction must be $MAX_LENGTH characters or less" }
  }
}

data class LoginIdentity(val provider: String, val subject: String) {
  init {
    require(provider.isNotBlank() && provider.length <= 32) { "Invalid identity provider" }
    require(subject.isNotBlank() && subject.length <= 128) { "Invalid identity subject" }
  }
}
