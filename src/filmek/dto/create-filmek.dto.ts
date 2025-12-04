import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator"

export class CreateFilmekDto {
  
  @IsString()
  @IsNotEmpty()
  title: string
  
  @IsString()
  @IsNotEmpty()
  leiras: string
  
  @IsOptional()
  @IsNumber()
  rating: number
  
  @IsOptional()
  @IsBoolean()
  isPublished: boolean
}
