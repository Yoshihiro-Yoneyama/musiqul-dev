package msq.musiqulapi.domain.model.collab.application

import msq.musiqulapi.domain.model.collab.recruitment.RecruitmentId
import msq.musiqulapi.domain.model.player.PlayerId

interface ApplicationRepository {
  fun findById(id: ApplicationId): Application?

  fun existsPendingOrApproved(recruitmentId: RecruitmentId, applicant: PlayerId): Boolean

  /** 同じ募集に承認待ちか参加中の応募がすでにあれば（同時に応募されたときも）入れずに false */
  fun insert(application: Application): Boolean

  fun save(application: Application)
}
