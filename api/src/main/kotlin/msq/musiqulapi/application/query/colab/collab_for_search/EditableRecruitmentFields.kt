package msq.musiqulapi.application.query.colab.collab_for_search

import msq.musiqulapi.domain.model.collab.recruitment.Artist
import msq.musiqulapi.domain.model.collab.recruitment.DeadLine
import msq.musiqulapi.domain.model.collab.recruitment.Memo
import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentName
import msq.musiqulapi.domain.model.collab.recruitment.RequiredInstrumentsAndCounts
import msq.musiqulapi.domain.model.collab.recruitment.SongTitle
import msq.musiqulapi.domain.model.util.Gender
import msq.musiqulapi.domain.model.util.Generation
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.domain.model.util.MusicGenre
import java.time.Instant

data class EditableRecruitmentFields(
  val name: String,
  val songTitle: String,
  val artist: String,
  val genres: List<String>,
  val ownerInstruments: List<String>,
  val recruitedInstruments: Map<String, Int>,
  val requiredGenerations: List<String>,
  val requiredGenders: List<String>,
  val deadline: Instant,
  val memo: String,
) {
  companion object {
    fun of(
      name: RecruitmentName,
      songTitle: SongTitle,
      artist: Artist,
      genres: List<MusicGenre>,
      ownerInstruments: List<Instrument>,
      recruitedInstruments: RequiredInstrumentsAndCounts,
      requiredGenerations: Set<Generation>,
      requiredGenders: Set<Gender>,
      deadline: DeadLine,
      memo: Memo,
    ) = EditableRecruitmentFields(
      name = name.value,
      songTitle = songTitle.value,
      artist = artist.value,
      genres = genres.map { it.name },
      ownerInstruments = ownerInstruments.map { it.name },
      recruitedInstruments =
      recruitedInstruments.value.map.entries.associate { (k, v) ->
        k.name to
          v.toInt()
      },
      requiredGenerations = requiredGenerations.map { it.name },
      requiredGenders = requiredGenders.map { it.name },
      deadline = deadline.value,
      memo = memo.value,
    )
  }
}
