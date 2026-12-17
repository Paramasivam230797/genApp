
import { Prisma } from '@prisma/client';
import { IsEnum,IsOptional,IsString,IsDateString,IsBoolean,IsInt,IsNumber,IsArray,IsNotEmpty } from 'class-validator';
import { ApiProperty,ApiPropertyOptional } from '@nestjs/swagger';


export class  Createwps_mohre_api_callsDto {
        @ApiPropertyOptional({
            type: `integer`,
            format: `int32`,
        })
        @IsOptional()
        wpsm_id?: number;
        @ApiPropertyOptional()
        @IsOptional()
        process_name?: string;
        @ApiPropertyOptional()
        @IsOptional()
        processing_system?: string;
        @ApiPropertyOptional()
        @IsOptional()
        response_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employer_mol_number?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employee_mol_number?: string;
        @ApiPropertyOptional()
        @IsOptional()
        additional_info?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employer_reg_id?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employer_eid?: string;
        @ApiPropertyOptional()
        @IsOptional()
        service_req?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        service_resp?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        service_req_encr?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        service_resp_encr?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        client_req?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        client_resp?: Prisma.InputJsonValue;
        @ApiPropertyOptional()
        @IsOptional()
        employer_unified_number?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employee_unified_number?: string;
        @ApiPropertyOptional()
        @IsOptional()
        pymt_rfnd_file_name?: string;
        @ApiPropertyOptional()
        @IsOptional()
        error_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        error_description?: string;
        @ApiPropertyOptional()
        @IsOptional()
        sif_name?: string;
        @ApiPropertyOptional()
        @IsOptional()
        salary_month?: string;
        @ApiPropertyOptional()
        @IsOptional()
        corporate_name?: string;
        @ApiPropertyOptional()
        @IsOptional()
        owner_name?: string;
        @ApiPropertyOptional()
        @IsOptional()
        owner_name_ar?: string;
        @ApiPropertyOptional()
        @IsOptional()
        owner_passport_no?: string;
        @ApiPropertyOptional()
        @IsOptional()
        is_cmpny_employer?: string;
        @ApiPropertyOptional()
        @IsOptional()
        is_dom_employer?: string;
        @ApiPropertyOptional()
        @IsOptional()
        owner_mol?: string;
        @ApiPropertyOptional()
        @IsOptional()
        corporate_name_ar?: string;
        @ApiPropertyOptional()
        @IsOptional()
        company_status_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        license_place?: string;
        @ApiPropertyOptional()
        @IsOptional()
        license_number?: string;
        @ApiPropertyOptional()
        @IsOptional()
        company_status?: string;
        @ApiPropertyOptional()
        @IsOptional()
        company_status_ar?: string;
        @ApiPropertyOptional()
        @IsOptional()
        licensce_place_ar?: string;
        @ApiPropertyOptional()
        @IsOptional()
        registration_type?: string;
        @ApiPropertyOptional()
        @IsOptional()
        status_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        employer_is_active?: string;
        @ApiPropertyOptional()
        @IsOptional()
        last_updated_date?: string;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        status_dated?: Date;
        @ApiPropertyOptional()
        @IsOptional()
        reg_audit_status?: string;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        reg_audit_date?: Date;
        @ApiPropertyOptional()
        @IsOptional()
        wps_status?: string;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        wps_status_month?: Date;
        @ApiPropertyOptional()
        @IsOptional()
        reg_audit?: string;
        @ApiPropertyOptional()
        @IsOptional()
        corporate_type?: string;
        @ApiPropertyOptional()
        @IsOptional()
        mohre_json?: Prisma.InputJsonValue;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        trs_created_date?: Date;
        @ApiPropertyOptional()
        @IsOptional()
        trs_created_by?: string;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        trs_modified_date?: Date;
        @ApiPropertyOptional()
        @IsOptional()
        trs_modified_by?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_process_id?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_access_profile?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_org_grp_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_org_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_role_grp_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_role_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_ps_grp_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_ps_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_sub_org_grp_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_sub_org_code?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_locked_by?: string;
        @ApiPropertyOptional({
            type: `string`,
            format: `date-time`,
        })
        @IsOptional()
        trs_locked_time?: Date;
        @ApiProperty()
        @IsString()
        trs_tenant_id: string;
        @ApiProperty()
        @IsString()
        trs_app_code: string;
        @ApiProperty()
        @IsString()
        trs_product_code: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_event_process_status?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_event_status?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_token_id?: string;
        @ApiPropertyOptional()
        @IsOptional()
        trs_version?: string;

        
}

