import { IsNotEmpty, IsString, IsInt, IsDateString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({ example: 'Tech Summit 2026' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'A conference about future technologies.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'tech' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Istanbul' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ example: '2026-06-15T10:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty({ example: 100 })
  @IsInt()
  @Min(1)
  maxParticipants: number;
}
