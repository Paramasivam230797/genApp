import { validate, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

class DTO {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  rule_text?: string;
  @ApiPropertyOptional()
  @IsNotEmpty()
  @IsString()
  @MaxLength(16)
  trs_tenant_id: string;
  @ApiPropertyOptional()
  @IsNotEmpty()
  @IsString()
  @MaxLength(16)
  trs_app_code: string;
  @ApiPropertyOptional()
  @IsNotEmpty()
  @IsString()
  @MaxLength(16)
  trs_product_code: string;
}

(async () => {
  const e: any = plainToInstance(DTO, { rule_text: 'ok', trs_app_code: 'APP', trs_product_code: 'PROD' });
  const e1 = await validate(e, { whitelist: true });
  console.log('global validate errors:', JSON.stringify(e1.map((x) => x.property)));
  console.log('own props after global:', JSON.stringify(Object.keys(e)));
  const e2 = await validate(e, { whitelist: true, forbidNonWhitelisted: true });
  console.log('route forbid errors:', JSON.stringify(e2.map((x) => x.property)));
  console.log('own props after route:', JSON.stringify(Object.keys(e)));
})();
