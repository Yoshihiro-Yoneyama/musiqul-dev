package msq.musiqulapi.application.query.colab.application

import msq.musiqulapi.domain.model.util.Instrument
import java.time.Instant
import java.util.UUID

interface ApplicationForListRepository {
  fun insertPending(
    id: UUID,
    applicant: UUID,
    recruitmentId: UUID,
    instrument: String,
    appliedAt: Instant,
  )

  fun delete(id: UUID)
}

interface MyApplicationsQueryService {
  /** 応募した順の新しいものから */
  fun list(applicant: UUID): List<MyApplication>
}

data class MyApplication(
  val id: UUID,
  val recruitmentId: UUID,
  val name: String,
  val songTitle: String,
  val artist: String,
  /** 募集者（リーダー）の名前。プロフィールを登録していなければ null */
  val ownerName: String?,
  val instrument: Instrument,
  val status: MyApplicationStatus,
  val appliedAt: Instant,
)

enum class MyApplicationStatus {
  PENDING,
  APPROVED,
  REJECTED,

  /** 募集が締め切られた（お断りされた応募は REJECTED のまま） */
  ENDED,
}
