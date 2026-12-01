// Tugas No 8

import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, IsUUID, Min, ValidateNested, } from 'class-validator';

export class OrderItemInputDto {
  @IsUUID()
  readonly bookId: string;

  @IsInt()
  @Min(1, { message: 'Jumlah pembelian minimal 1' })
  readonly quantity: number;
}

export class CreateOrderDto {
  @IsUUID()
  readonly customerId: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Minimal satu buku harus dipesan' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  readonly items: OrderItemInputDto[];
}
