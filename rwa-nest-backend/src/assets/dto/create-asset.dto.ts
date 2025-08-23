import { IsString, IsNumber, IsIn } from 'class-validator';

export class CreateAssetDto {
  @IsString()
  name: string;

  @IsString()
  location: string;

  @IsIn(['real_estate', 'art', 'intellectual_property'])
  assetType: 'real_estate' | 'art' | 'intellectual_property';

  @IsNumber()
  area: number;

  @IsNumber()
  age: number;
}
