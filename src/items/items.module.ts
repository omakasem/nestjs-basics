import { Module } from "@nestjs/common";
import { ItemsController } from "./items.controller";
import { ItemsService } from "./items.service";

/**
 * Items 기능 모듈
 *
 * NestJS 모듈 구성 요소:
 * - controllers: ItemsController가 HTTP 요청을 처리
 * - providers: ItemsService가 비즈니스 로직 담당
 *
 * 의존성 주입(DI) 흐름:
 * 1. ItemsService가 providers에 등록됨
 * 2. NestJS IoC 컨테이너가 인스턴스 생성
 * 3. ItemsController 생성자에 자동 주입됨
 */
@Module({
  controllers: [ItemsController],
  providers: [ItemsService],
})
export class ItemsModule {}
