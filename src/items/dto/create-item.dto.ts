import {
  IsString,
  IsNumber,
  IsOptional,
  Min,
  MaxLength,
} from "class-validator";

export class CreateItemDto {
  @IsString({ message: "이름은 문자열이어야 합니다" })
  @MaxLength(100, { message: "이름은 100자 이하여야 합니다" })
  name: string;

  @IsString({ message: "설명은 문자열이어야 합니다" })
  @IsOptional()
  @MaxLength(500, { message: "설명은 500자 이하여야 합니다" })
  description?: string;

  @IsNumber({}, { message: "가격은 숫자여야 합니다" })
  @Min(0, { message: "가격은 0 이상이어야 합니다" })
  price: number;
}
