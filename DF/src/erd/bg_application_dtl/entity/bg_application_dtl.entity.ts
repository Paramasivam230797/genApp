
import { bg_application_dtl } from '@prisma/client';
import { IsEnum,IsOptional } from 'class-validator';
import { ApiProperty,ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';



export class  bg_application_dtlEntity implements Omit<bg_application_dtl,"bg_amount"|"margin_percentage"|"exchange_rate"|"margin_amount_inr"|"commission_rate_pa"|"est_commission_inr"|"est_total_deposit_inr">{
    @ApiProperty({example:"bigint"})
    bgad_id:bigint;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    guarantee_type:number;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    guarantee_type_other:string;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    currency_id:number;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    bg_amount: number | null;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    contract_no:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString().split('T')[0] : value)
    @ApiPropertyOptional({example:"date"})
    @IsOptional()
    contract_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    purpose:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_name:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_address:string;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    beneficiary_country_id:number;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_account_no:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_name:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    bank_code_type:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_address:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    valid_until_date:Date;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    claim_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    place_of_expiry:string;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    guarantee_wording:any;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    margin_percentage: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    exchange_rate: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    margin_amount_inr: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    commission_rate_pa: number | null;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    est_tenor_days:number;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    est_commission_inr: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    est_total_deposit_inr: number | null;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    charges_dtl:any;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    additional_dtl:any;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiProperty({example:"datetime"})
    trs_created_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_created_by:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    trs_modified_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_modified_by:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_process_id:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_access_profile:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_org_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_org_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_role_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_role_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_ps_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_ps_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_sub_org_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_sub_org_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_locked_by:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    trs_locked_time:Date;
    @ApiProperty({example:"string"})
    trs_tenant_id:string;
    @ApiProperty({example:"string"})
    trs_app_code:string;
    @ApiProperty({example:"string"})
    trs_product_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_event_process_status:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_event_status:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_token_id:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_version:string;
    @ApiProperty({example:"bigint"})
    bgap_id: bigint;
}
      
export class  bg_application_dtl_OnlyParentEntity {
    @ApiProperty({example:"bigint"})
    bgad_id:bigint;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    guarantee_type:number;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    guarantee_type_other:string;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    currency_id:number;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    bg_amount: number | null;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    contract_no:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString().split('T')[0] : value)
    @ApiPropertyOptional({example:"date"})
    @IsOptional()
    contract_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    purpose:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_name:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_address:string;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    beneficiary_country_id:number;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_account_no:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_name:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    bank_code_type:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    beneficiary_bank_address:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    valid_until_date:Date;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    claim_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    place_of_expiry:string;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    guarantee_wording:any;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    margin_percentage: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    exchange_rate: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    margin_amount_inr: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    commission_rate_pa: number | null;
    @ApiPropertyOptional({example:"number"})
    @IsOptional()
    est_tenor_days:number;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    est_commission_inr: number | null;
    @ApiPropertyOptional({example:"decimal"})
    @IsOptional()
    est_total_deposit_inr: number | null;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    charges_dtl:any;
    @ApiPropertyOptional({example:"any"})
    @IsOptional()
    additional_dtl:any;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiProperty({example:"datetime"})
    trs_created_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_created_by:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    trs_modified_date:Date;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_modified_by:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_process_id:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_access_profile:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_org_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_org_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_role_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_role_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_ps_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_ps_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_sub_org_grp_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_sub_org_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_locked_by:string;
    @Transform(({ value }) => value instanceof Date ? value.toISOString() : value)
    @ApiPropertyOptional({example:"datetime"})
    @IsOptional()
    trs_locked_time:Date;
    @ApiProperty({example:"string"})
    trs_tenant_id:string;
    @ApiProperty({example:"string"})
    trs_app_code:string;
    @ApiProperty({example:"string"})
    trs_product_code:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_event_process_status:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_event_status:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_token_id:string;
    @ApiPropertyOptional({example:"string"})
    @IsOptional()
    trs_version:string;
}


export { bg_application_dtl };