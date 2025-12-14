import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreatePersonDto {
  @ApiProperty({
    description: 'Name of the person',
    example: 'Kevser Ağdaş',required:true
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Phone number of the person',
    example: '09876554444',
  })
  @IsString()
  @IsNotEmpty()
  number: string;
}