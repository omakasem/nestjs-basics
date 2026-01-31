import { Module } from "@nestjs/common";
import { ItemsModule } from "./items/items.module";

/**
 * 루트 애플리케이션 모듈
 *
 * NestJS의 모듈 시스템:
 * - 모듈은 관련된 기능을 그룹화하는 단위입니다
 * - @Module 데코레이터로 메타데이터를 정의합니다
 * - imports: 다른 모듈을 가져옵니다
 * - controllers: HTTP 요청을 처리하는 컨트롤러를 등록합니다
 * - providers: 의존성 주입될 서비스를 등록합니다
 * - exports: 다른 모듈에서 사용할 수 있도록 내보냅니다
 */
@Module({
  imports: [ItemsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
