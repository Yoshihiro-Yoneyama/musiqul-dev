package msq.musiqulapi.domain.model.player

import msq.musiqulapi.domain.model.util.Instrument

data class PlayerProfile(
  val playerId: PlayerId,
  val name: PlayerName,
  val birthYear: BirthYear,
  val birthYearPublic: Boolean,
  val instruments: Set<Instrument>,
  val introduction: Introduction,
) {
  init {
    require(instruments.isNotEmpty()) { "At least one instrument is required" }
  }
}
