package msq.musiqulapi.presentation.query.collab.application

import msq.musiqulapi.application.query.colab.application.MyApplication
import msq.musiqulapi.application.query.colab.application.MyApplicationsQueryService
import msq.musiqulapi.presentation.auth.playerId
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.security.Principal

@RestController
class MyApplicationsController(private val queryService: MyApplicationsQueryService) {
  @GetMapping("/api/me/applications")
  fun list(principal: Principal): MyApplicationsResponse =
    MyApplicationsResponse(queryService.list(principal.playerId()))
}

data class MyApplicationsResponse(val items: List<MyApplication>)
