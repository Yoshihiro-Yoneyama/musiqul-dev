package msq.musiqulapi.infrastructure.query.application

import org.jooq.impl.DSL.field
import org.jooq.impl.DSL.name
import org.jooq.impl.DSL.table
import org.jooq.impl.SQLDataType

object ApplicationForListTable {
  val TABLE = table(name("musiqul_query", "application"))
  val APPLICATION_ID =
    field(name("musiqul_query", "application", "application_id"), SQLDataType.UUID)
  val APPLICANT_ID = field(name("musiqul_query", "application", "applicant_id"), SQLDataType.UUID)
  val RECRUITMENT_ID =
    field(name("musiqul_query", "application", "recruitment_id"), SQLDataType.UUID)
  val INSTRUMENT = field(name("musiqul_query", "application", "instrument"), SQLDataType.CLOB)
  val STATUS = field(name("musiqul_query", "application", "status"), SQLDataType.CLOB)
  val APPLIED_AT = field(name("musiqul_query", "application", "applied_at"), SQLDataType.INSTANT)
}
