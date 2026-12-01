package msq.musiqulapi

import org.springframework.boot.test.context.SpringBootTest
import org.springframework.test.context.ActiveProfiles
import org.springframework.test.context.DynamicPropertyRegistry
import org.springframework.test.context.DynamicPropertySource
import org.testcontainers.postgresql.PostgreSQLContainer

/**
 * Testcontainers の PostgreSQL を使うテストの共通部分。
 * コンテナはテストの実行中に 1 つだけ起動し、起動時に Flyway で db/migration を流す。
 */
@SpringBootTest
@ActiveProfiles("test")
abstract class DatabaseTest {
  companion object {
    private val postgres =
      PostgreSQLContainer("postgres:19-alpine").apply {
        withDatabaseName("testdb")
        withUsername("testuser")
        withPassword("testpass")
        start()
      }

    @DynamicPropertySource
    @JvmStatic
    fun configureProperties(registry: DynamicPropertyRegistry) {
      registry.add("spring.datasource.url", postgres::getJdbcUrl)
      registry.add("spring.datasource.username", postgres::getUsername)
      registry.add("spring.datasource.password", postgres::getPassword)
    }
  }
}
