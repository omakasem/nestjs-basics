import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

/**
 * NestJS 애플리케이션 진입점
 *
 * NestFactory를 사용하여 애플리케이션 인스턴스를 생성합니다.
 * ValidationPipe를 전역으로 설정하여 모든 요청에 대해 DTO 유효성 검사를 수행합니다.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 전역 ValidationPipe 설정
  // - whitelist: DTO에 정의되지 않은 속성은 자동으로 제거
  // - forbidNonWhitelisted: DTO에 없는 속성이 있으면 요청 거부
  // - transform: 요청 데이터를 DTO 클래스의 인스턴스로 자동 변환
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(3000);
  console.log("🚀 NestJS 서버가 http://localhost:3000 에서 실행 중입니다");
}

bootstrap();
