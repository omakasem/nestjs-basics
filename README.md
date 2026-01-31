# NestJS 기초 학습 프로젝트

NestJS 프레임워크의 핵심 개념을 학습하기 위한 데모 프로젝트입니다.

## 📚 커리큘럼 구조

### Epic 0: NestJS 기초

- 프로젝트 생성 및 구조 이해
- 모듈 시스템 (`@Module` 데코레이터)
- 의존성 주입(Dependency Injection) 패턴

### Epic 1: REST API 개발

- 컨트롤러와 라우팅 (`@Controller`, `@Get`, `@Post` 등)
- DTO와 Validation Pipes (`class-validator`)
- 예외 처리 (`ExceptionFilter`)
- 인터셉터 (`Interceptor`)

### Epic 2: 데이터베이스 연동

- Entity 정의 (TypeORM `@Entity`)
- Repository 패턴
- 마이그레이션 개념

---

## 🚀 시작하기

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run start:dev

# 프로덕션 빌드
npm run build
npm run start:prod
```

서버가 실행되면 `http://localhost:3000`에서 접속할 수 있습니다.

---

## 📁 프로젝트 구조

```
src/
├── main.ts                    # 애플리케이션 진입점
├── app.module.ts              # 루트 모듈
├── items/                     # Items 기능 모듈
│   ├── items.module.ts        # 모듈 정의
│   ├── items.controller.ts    # HTTP 요청 처리
│   ├── items.service.ts       # 비즈니스 로직
│   ├── dto/
│   │   ├── create-item.dto.ts # 생성 DTO
│   │   └── update-item.dto.ts # 수정 DTO
│   └── entities/
│       └── item.entity.ts     # TypeORM 엔티티
└── common/                    # 공통 기능
    ├── http-exception.filter.ts  # 예외 필터
    └── transform.interceptor.ts  # 응답 변환 인터셉터
```

---

## 🔑 핵심 개념 설명

### 1. 모듈 시스템 (Module System)

NestJS는 모듈 기반 아키텍처를 사용합니다.

```typescript
@Module({
  imports: [], // 다른 모듈 가져오기
  controllers: [], // HTTP 요청 처리 컨트롤러
  providers: [], // 서비스 및 의존성 주입 대상
  exports: [], // 외부 모듈에 노출할 프로바이더
})
export class AppModule {}
```

### 2. 의존성 주입 (Dependency Injection)

```typescript
@Injectable()
export class ItemsService { ... }

@Controller('items')
export class ItemsController {
  // 생성자를 통한 자동 주입
  constructor(private readonly itemsService: ItemsService) {}
}
```

### 3. DTO와 Validation

```typescript
export class CreateItemDto {
  @IsString({ message: "이름은 문자열이어야 합니다" })
  @MaxLength(100)
  name: string;

  @IsNumber()
  @Min(0)
  price: number;
}
```

### 4. 예외 필터 (Exception Filter)

```typescript
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    // 커스텀 에러 응답 포맷
  }
}
```

### 5. 인터셉터 (Interceptor)

```typescript
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    console.log("요청 시작...");
    return next.handle().pipe(tap(() => console.log("요청 완료")));
  }
}
```

---

## 🛠️ API 엔드포인트

| 메서드 | 경로         | 설명             |
| ------ | ------------ | ---------------- |
| GET    | `/items`     | 모든 아이템 조회 |
| GET    | `/items/:id` | 특정 아이템 조회 |
| POST   | `/items`     | 새 아이템 생성   |
| PUT    | `/items/:id` | 아이템 수정      |
| DELETE | `/items/:id` | 아이템 삭제      |

### 요청 예시

```bash
# 모든 아이템 조회
curl http://localhost:3000/items

# 새 아이템 생성
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -d '{"name": "새 상품", "description": "설명", "price": 10000}'

# 아이템 수정
curl -X PUT http://localhost:3000/items/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "수정된 상품명"}'

# 아이템 삭제
curl -X DELETE http://localhost:3000/items/1
```

---

## 📖 학습 자료

- [NestJS 공식 문서](https://docs.nestjs.com/)
- [TypeORM 문서](https://typeorm.io/)
- [class-validator 문서](https://github.com/typestack/class-validator)

---

## 📝 라이선스

MIT
