package msq.musiqulapi.infrastructure.query.collab_for_search

import org.jooq.JSONB
import org.jooq.impl.DSL.field
import org.jooq.impl.DSL.name
import org.jooq.impl.DSL.table
import org.jooq.impl.SQLDataType

/** jOOQ のコード生成は musiqul_command だけが対象なので、列を手で定義する */
object RecruitmentForSearchTable {
  val TABLE = table(name("musiqul_query", "recruitment"))
  val RECRUITMENT_ID = field(name("recruitment_id"), SQLDataType.UUID)
  val OWNER_ID = field(name("owner_id"), SQLDataType.UUID)
  val QUALIFIED_RECRUITMENT_ID =
    field(name("musiqul_query", "recruitment", "recruitment_id"), SQLDataType.UUID)
  val QUALIFIED_OWNER_ID = field(name("musiqul_query", "recruitment", "owner_id"), SQLDataType.UUID)
  val NAME = field(name("name"), SQLDataType.CLOB)
  val SONG_TITLE = field(name("song_title"), SQLDataType.CLOB)
  val ARTIST = field(name("artist"), SQLDataType.CLOB)
  val GENRES = field(name("genres"), SQLDataType.CLOB.array())
  val OWNER_INSTRUMENTS = field(name("owner_instruments"), SQLDataType.CLOB.array())
  val RECRUITED_INSTRUMENTS = field(name("recruited_instruments"), SQLDataType.JSONB)
  val REQUIRED_GENERATIONS = field(name("required_generations"), SQLDataType.CLOB.array())
  val REQUIRED_GENDERS = field(name("required_genders"), SQLDataType.CLOB.array())
  val DEADLINE = field(name("deadline"), SQLDataType.INSTANT)
  val MEMO = field(name("memo"), SQLDataType.CLOB)
  val STATUS = field(name("status"), SQLDataType.CLOB)

  val COLUMNS =
    listOf(
      RECRUITMENT_ID,
      OWNER_ID,
      NAME,
      SONG_TITLE,
      ARTIST,
      GENRES,
      OWNER_INSTRUMENTS,
      RECRUITED_INSTRUMENTS,
      REQUIRED_GENERATIONS,
      REQUIRED_GENDERS,
      DEADLINE,
      MEMO,
      STATUS,
    )

  fun toJsonb(counts: Map<String, Int>): JSONB = JSONB.valueOf(
    counts.entries.joinToString(
      ",",
      "{",
      "}",
    ) { (instrument, count) -> "\"$instrument\":$count" },
  )

  private val countEntry = Regex("\"([A-Z_]+)\"\\s*:\\s*(\\d+)")

  fun fromJsonb(json: JSONB): Map<String, Int> =
    countEntry.findAll(json.data()).associate { it.groupValues[1] to it.groupValues[2].toInt() }
}
