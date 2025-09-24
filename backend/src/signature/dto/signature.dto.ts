import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateSignatureDto {
  @IsString()
  @IsNotEmpty()
  contractId: string;

  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsNumber()
  price: number;

  @IsString()
  @IsNotEmpty()
  validityDate: string;

  @IsNumber()
  amount: number;

  @IsNumber()
  noncomplianceFee: number;

  @IsString()
  @IsNotEmpty()
  signature: string; // base64 PNG data
}
