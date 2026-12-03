package msq.musiqulapi.infrastructure.command.player

import msq.musiqulapi.domain.model.player.LoginIdentity
import msq.musiqulapi.domain.model.player.PlayerId
import msq.musiqulapi.domain.model.player.PlayerIdentityRepository
import nu.studer.sample.tables.references.PLAYER
import nu.studer.sample.tables.references.PLAYER_IDENTITY
import org.jooq.DSLContext
import org.springframework.stereotype.Repository

@Repository
class PlayerIdentityRepositoryImpl(private val dsl: DSLContext) : PlayerIdentityRepository {

  override fun findPlayerId(identity: LoginIdentity): PlayerId? = dsl
    .select(PLAYER_IDENTITY.PLAYER_ID)
    .from(PLAYER_IDENTITY)
    .where(PLAYER_IDENTITY.PROVIDER.eq(identity.provider))
    .and(PLAYER_IDENTITY.SUBJECT.eq(identity.subject))
    .fetchOne(PLAYER_IDENTITY.PLAYER_ID)
    ?.let(PlayerId::from)

  override fun tryCreatePlayer(playerId: PlayerId, identity: LoginIdentity): Boolean {
    dsl.insertInto(PLAYER).set(PLAYER.PLAYER_ID, playerId.value).execute()
    val inserted =
      dsl
        .insertInto(PLAYER_IDENTITY)
        .set(PLAYER_IDENTITY.PROVIDER, identity.provider)
        .set(PLAYER_IDENTITY.SUBJECT, identity.subject)
        .set(PLAYER_IDENTITY.PLAYER_ID, playerId.value)
        .onConflictDoNothing()
        .execute()
    if (inserted == 0) {
      // 同じ ID の初回のログインが同時に来て、先に別の player と結びついた
      dsl.deleteFrom(PLAYER).where(PLAYER.PLAYER_ID.eq(playerId.value)).execute()
    }
    return inserted == 1
  }
}
