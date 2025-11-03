import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ example: 'Istanbul' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ example: 'Dudullu mah. No: 5' })
  @IsString()
  @IsNotEmpty()
  street: string;

  @ApiProperty({ example: '34660' })
  @IsString()
  postalCode: string;

  @ApiProperty({ example: 1, description: 'Person ID' })
  @IsNumber()
  personId: number;
}
