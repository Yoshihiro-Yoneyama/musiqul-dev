package msq.musiqulapi.presentation.query.collab.recruitment

import msq.musiqulapi.application.query.colab.collab_for_search.RecruitmentSummary
import msq.musiqulapi.application.query.colab.collab_for_search.SearchCursor
import msq.musiqulapi.application.query.colab.collab_for_search.SearchRecruitmentsInput
import msq.musiqulapi.application.query.colab.collab_for_search.SearchRecruitmentsQueryService
import msq.musiqulapi.domain.model.util.Gender
import msq.musiqulapi.domain.model.util.Generation
import msq.musiqulapi.domain.model.util.Instrument
import msq.musiqulapi.domain.model.util.MusicGenre
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import java.time.Instant
import java.util.UUID

@RestController
class SearchRecruitmentsController(val queryService: SearchRecruitmentsQueryService) {
  @GetMapping("/api/recruitments")
  fun search(
    @RequestParam keyword: String?,
    @RequestParam(defaultValue = "") genres: List<String>,
    @RequestParam(defaultValue = "") instruments: List<String>,
    @RequestParam(defaultValue = "") generations: List<String>,
    @RequestParam(defaultValue = "") genders: List<String>,
    @RequestParam cursor: String?,
  ): SearchRecruitmentsResponse {
    val output =
      queryService.search(
        SearchRecruitmentsInput(
          keyword = keyword,
          genres = genres.filter(String::isNotEmpty).map(MusicGenre::valueOf).toSet(),
          instruments = instruments.filter(String::isNotEmpty).map(Instrument::valueOf).toSet(),
          generations = generations.filter(String::isNotEmpty).map(Generation::valueOf).toSet(),
          genders = genders.filter(String::isNotEmpty).map(Gender::valueOf).toSet(),
          after = cursor?.let(SearchCursor::decode),
        ),
      )
    return SearchRecruitmentsResponse(
      output.items.map(SearchRecruitmentsResponse.Item::from),
      output.next?.encode(),
    )
  }
}

data class SearchRecruitmentsResponse(val items: List<Item>, val nextCursor: String?) {
  data class Item(
    val id: UUID,
    val ownerName: String?,
    val name: String,
    val songTitle: String,
    val artist: String,
    val genres: List<MusicGenre>,
    val ownerInstruments: List<Instrument>,
    val recruitedInstruments: List<InstrumentCount>,
    val requiredGenerations: List<Generation>,
    val requiredGenders: List<Gender>,
    val deadline: Instant,
    val memo: String,
  ) {
    companion object {
      fun from(summary: RecruitmentSummary) = Item(
        id = summary.id,
        ownerName = summary.ownerName,
        name = summary.name,
        songTitle = summary.songTitle,
        artist = summary.artist,
        genres = summary.genres,
        ownerInstruments = summary.ownerInstruments,
        recruitedInstruments =
        summary.recruitedInstruments.toSortedMap().map { (instrument, count) ->
          InstrumentCount(
            instrument,
            count,
          )
        },
        requiredGenerations = summary.requiredGenerations,
        requiredGenders = summary.requiredGenders,
        deadline = summary.deadline,
        memo = summary.memo,
      )
    }
  }

  data class InstrumentCount(val instrument: Instrument, val count: Int)
}
