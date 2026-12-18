
import { Controller, Get, Post, Body, Patch, Param, Delete,UseGuards,Query,Req,NotFoundException,Headers,UsePipes,ValidationPipe,UnauthorizedException} from '@nestjs/common';
import { bg_application_dtlService } from './bg_application_dtl.service';
//import { Prisma } from '@prisma/client';
import { ApiOkResponse, ApiTags,ApiOperation,ApiBody,
  ApiQuery,ApiParam,
  ApiBadRequestResponse,ApiUnauthorizedResponse,
  ApiForbiddenResponse,ApiNotAcceptableResponse,
  ApiConflictResponse,ApiNotFoundResponse,
  ApiMethodNotAllowedResponse,
  ApiRequestTimeoutResponse,
  ApiGoneResponse,
  ApiUnsupportedMediaTypeResponse,
  ApiUnprocessableEntityResponse,
  ApiInternalServerErrorResponse,
  ApiNotImplementedResponse,
  ApiBadGatewayResponse,
  ApiServiceUnavailableResponse,
  ApiGatewayTimeoutResponse,
  ApiBearerAuth ,
  ApiCreatedResponse,
  ApiHeader
} from '@nestjs/swagger';
import { bg_application_dtlEntity } from './entity/bg_application_dtl.entity';
//import { CreateBgApplicationDtlDto } from '../prisma/dto/create-bgApplicationDtl.dto';
//import { UpdateBgApplicationDtlDto } from '../prisma/dto/update-bgApplicationDtl.dto';
import { Createbg_application_dtlDto } from './dto/Createbg_application_dtl.dto';
import { Updatebg_application_dtlDto } from './dto/Updatebg_application_dtl.dto';
import { plainToInstance } from 'class-transformer';
import { UfService } from 'src/Torus/v1/uf/uf.service';
import { PrismaModelValidationPipe } from 'src/pipes/prisma-model-validation.pipe';
import { JwtServices } from 'src/jwt.services';

 
@Controller('bg_application_dtl')
@ApiTags('ERD API')
export class bg_application_dtlController {
  constructor(
    private readonly bg_application_dtlService: bg_application_dtlService,
    private readonly ufservice: UfService,
    private readonly jwtServices: JwtServices
  ) {}

  @Get("/schema")
  @ApiBearerAuth('JWT-auth')
  @ApiOkResponse({ type: bg_application_dtlEntity })
  @ApiOperation({
    summary: 'schema validation',
    description: 'Retrive the datatype of the bg_application_dtl table',
  })
  async findSchema(@Headers() authHeader: string,@Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    //await this.ufservice.introspectToken(authHeader,"",token);
    return this.bg_application_dtlService.findSchema(token);
  }

  @Get('/get')
  @ApiBearerAuth('JWT-auth')
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Filter the records',
    description: 'Filter all the records from the bg_application_dtl table',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Number of records to fetch' })
  async findAllmethod(@Headers() authHeader: string,@Query() query: any,@Body() body: any,@Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    //await this.ufservice.introspectToken(authHeader,"",token);
    const { limit }:{ limit:number } = query;
    const { selectColumns}:{ selectColumns:any } = body;
    const sortingcolumns = req?.headers?.sortingcolumns ?JSON.parse(req?.headers?.sortingcolumns):{};
    return this.bg_application_dtlService.findAllmethod(query, +limit,selectColumns,token,req.authContext,sortingcolumns);
  }

  @Get(':bgad_id')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiParam({name: 'bgad_id',type:Number})
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Fetch the only one record',
    description: 'Read only one records from the bg_application_dtl table',
  })
  
  async findOne(@Headers('xDetokenize') detokenize: string,@Headers() authHeader: string,@Param('bgad_id') bgad_id:number,@Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);
    const result = await this.bg_application_dtlService.findOne(+bgad_id,token,detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }
 
  @Get()
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBearerAuth('JWT-auth')
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Read all the records',
    description: 'Read all the records from the bg_application_dtl table',
  })
  
  async findAll(@Headers('xDetokenize') detokenize: string,@Headers() authHeader: string,@Req() req: any,@Query() query?: Record<string, any>) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
      detokenizeData["sortingcolumns"] = req?.headers?.sortingcolumns ?JSON.parse(req?.headers?.sortingcolumns):{};
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);
    let presentQueryKeys:any=[
    ]
    let comingQueryKeys:any=Object.keys(query)||[]
    let isComingQuerysAreValid=true;
    if(comingQueryKeys.length==0)
      {
        isComingQuerysAreValid = true;
      }
  
      // If arrays have different lengths, they cannot be equal
      if (comingQueryKeys.length > presentQueryKeys.length) {
        isComingQuerysAreValid= false;
      }
      // Compare each element after sorting
      for (let i = 0; i < comingQueryKeys.length; i++) {
        if (!presentQueryKeys.includes(comingQueryKeys[i])) {
          isComingQuerysAreValid=false;
        }
      }
    if (req.originalUrl.includes('?') && req.originalUrl.split('?')[1].includes('/') || isComingQuerysAreValid==false) {
      throw new NotFoundException('Invalid query parameter structure.');
    }
    const result = await this.bg_application_dtlService.findAll(token,req.authContext,detokenize,detokenizeData,);
    return plainToInstance(bg_application_dtlEntity, result);
  } 

  @Post()
  @UsePipes(new PrismaModelValidationPipe('bg_application_dtl'), new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xCdcaRole', required: false })
  @ApiHeader({ name: 'xCdcaUsername', required: false })
  @ApiHeader({ name: 'xCdcaRemarks', required: false })
  @ApiHeader({ name: 'xCdcaApprovalStatus', required: false })
  @ApiHeader({ name: 'xCdcaApprovalID', required: false })
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBody({ type: Createbg_application_dtlDto })
  @ApiCreatedResponse({ type: bg_application_dtlEntity })
  @ApiOperation({
    summary: 'Create the record',
    description: 'Create the record for the bg_application_dtl table',
  })
  
  async create(
    @Headers('xDetokenize') detokenize: string,
    @Headers('xCdcaRole') mcRole: string,
    @Headers('xCdcaUsername') mcUsername: string,
    @Headers('xCdcaRemarks') mcRemarks: string,
    @Headers('xCdcaApprovalStatus') mcApprovalStatus: string,
    @Headers('xCdcaApprovalID') mcApprovalID: string,
    @Headers() authHeader: string,
    @Body() createbg_application_dtlDto: Createbg_application_dtlDto,
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);

    // Flag-driven routing: if maker-checker headers are present, use createMaster
    if (mcRole && mcUsername) {
      // Maker-checker identity comes from the verified token, never from the
      // xCdcaUsername header — that header previously let any caller submit or
      // approve a change under someone else's name. Role still arrives by
      // header, so maker != checker must be enforced in
      // tam.approve_change_by_record, which already receives p_checker_id.
      const mcIdentity = req.authContext?.loginId;
      if (!mcIdentity) {
        throw new UnauthorizedException('Maker-checker action requires an authenticated user');
      }

      const makerInfo = { role: mcRole, username: mcIdentity, remarks: mcRemarks, approvalStatus: mcApprovalStatus,approvalId:mcApprovalID,detokenize:detokenize };
      const result = await this.bg_application_dtlService.createMaster(createbg_application_dtlDto, makerInfo, token, req.authContext);
      return result;
    }

    const result = this.bg_application_dtlService.create(createbg_application_dtlDto,token,detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }
 
  @Patch(':bgad_id')
  // Every field in Updateaccount_documentsDto is @IsOptional()-decorated, so
  // whitelist+forbidNonWhitelisted is safe here (unlike the global pipe,
  // which stays lenient for DTOs with undecorated fields) — it now rejects
  // body fields outside the DTO's declared shape instead of silently
  // accepting them into a Prisma update.
  @UsePipes(new PrismaModelValidationPipe('bg_application_dtl', true), new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  @ApiBearerAuth('JWT-auth')
  @ApiParam({name: 'bgad_id',type:Number})
  @ApiHeader({ name: 'xCdcaRole', required: false })
  @ApiHeader({ name: 'xCdcaUsername', required: false })
  @ApiHeader({ name: 'xCdcaRemarks', required: false })
  @ApiHeader({ name: 'xCdcaApprovalStatus', required: false })
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBody({ type: Updatebg_application_dtlDto })
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Update the record',
    description: 'Update the record for the bg_application_dtl table',
  })
    
  async update(
    @Headers('xDetokenize') detokenize: string,
    @Headers('xCdcaRole') mcRole: string,
    @Headers('xCdcaUsername') mcUsername: string,
    @Headers('xCdcaRemarks') mcRemarks: string,
    @Headers('xCdcaApprovalStatus') mcApprovalStatus: string,
    @Headers() authHeader: string,
@Param('bgad_id') bgad_id:number,
    @Body() updatebg_application_dtlDto: Updatebg_application_dtlDto,
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);

    // Flag-driven routing: if maker-checker headers are present, use updateMaster
    if (mcRole && mcUsername) {
      // Maker-checker identity comes from the verified token, never from the
      // xCdcaUsername header — that header previously let any caller submit or
      // approve a change under someone else's name. Role still arrives by
      // header, so maker != checker must be enforced in
      // tam.approve_change_by_record, which already receives p_checker_id.
      const mcIdentity = req.authContext?.loginId;
      if (!mcIdentity) {
        throw new UnauthorizedException('Maker-checker action requires an authenticated user');
      }

      const makerInfo = { role: mcRole, username: mcIdentity, remarks: mcRemarks,approvalStatus: mcApprovalStatus,detokenize: detokenize };
      const result = await this.bg_application_dtlService.updateMaster(+bgad_id,updatebg_application_dtlDto,makerInfo,token,req.authContext);
      return result;
    }

    const result = await this.bg_application_dtlService.update(+bgad_id,updatebg_application_dtlDto,token,detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }
 
  @Delete(':bgad_id')
  @ApiBearerAuth('JWT-auth')
  @ApiParam({name: 'bgad_id',type:Number})
  @ApiHeader({ name: 'xCdcaRole', required: false })
  @ApiHeader({ name: 'xCdcaUsername', required: false })
  @ApiHeader({ name: 'xCdcaRemarks', required: false })
  @ApiHeader({ name: 'xCdcaApprovalStatus', required: false })
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Delete the record',
    description: 'Delete the record for the bg_application_dtl table',
  })
  
  async remove(
    @Headers('xDetokenize') detokenize: string,
    @Headers('xCdcaRole') mcRole: string,
    @Headers('xCdcaUsername') mcUsername: string,
    @Headers('xCdcaRemarks') mcRemarks: string,
    @Headers('xCdcaApprovalStatus') mcApprovalStatus: string,
    @Headers() authHeader: string,
@Param('bgad_id') bgad_id:number,
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);

    // Flag-driven routing: if maker-checker headers are present, use deleteMaster
    if (mcRole && mcUsername) {
      // Maker-checker identity comes from the verified token, never from the
      // xCdcaUsername header — that header previously let any caller submit or
      // approve a change under someone else's name. Role still arrives by
      // header, so maker != checker must be enforced in
      // tam.approve_change_by_record, which already receives p_checker_id.
      const mcIdentity = req.authContext?.loginId;
      if (!mcIdentity) {
        throw new UnauthorizedException('Maker-checker action requires an authenticated user');
      }

      const makerInfo = { role: mcRole, username: mcIdentity, remarks: mcRemarks,approvalStatus: mcApprovalStatus,detokenize: detokenize };
      const result = await this.bg_application_dtlService.deleteMaster(+bgad_id,makerInfo,token,req.authContext);
      return result;
    }

    const result = await this.bg_application_dtlService.remove(+bgad_id,token,detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }  
 
  @Get('/find/first')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  //@ApiParam({name: ''})
  @ApiOkResponse({ type: bg_application_dtlEntity })
  @ApiOperation({
    summary: 'Fetch the first record',
    description: 'Read first record from the bg_application_dtl table',
  })
  
  async findFirst(@Headers('xDetokenize') detokenize: string,@Headers() authHeader: string,@Param() params: any, @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);
    const result = await this.bg_application_dtlService.findFirst(token, detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }

  @Get('/find/last')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  //@ApiParam({name: ''})
  @ApiOkResponse({ type: bg_application_dtlEntity })
  @ApiOperation({
    summary: 'Fetch the last record',
    description: 'Read last record from the bg_application_dtl table',
  })
  
  async findLast(@Headers('xDetokenize') detokenize: string,@Headers() authHeader: string,@Param() params: any, @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    let detokenizeData = {};
      detokenizeData["bgad_id"] = req.headers.bgad_id || "";
      detokenizeData["guarantee_type"] = req.headers.guarantee_type || "";
      detokenizeData["guarantee_type_other"] = req.headers.guarantee_type_other || "";
      detokenizeData["currency_id"] = req.headers.currency_id || "";
      detokenizeData["bg_amount"] = req.headers.bg_amount || "";
      detokenizeData["contract_no"] = req.headers.contract_no || "";
      detokenizeData["contract_date"] = req.headers.contract_date || "";
      detokenizeData["purpose"] = req.headers.purpose || "";
      detokenizeData["beneficiary_name"] = req.headers.beneficiary_name || "";
      detokenizeData["beneficiary_address"] = req.headers.beneficiary_address || "";
      detokenizeData["beneficiary_country_id"] = req.headers.beneficiary_country_id || "";
      detokenizeData["beneficiary_account_no"] = req.headers.beneficiary_account_no || "";
      detokenizeData["beneficiary_bank_name"] = req.headers.beneficiary_bank_name || "";
      detokenizeData["bank_code_type"] = req.headers.bank_code_type || "";
      detokenizeData["beneficiary_bank_code"] = req.headers.beneficiary_bank_code || "";
      detokenizeData["beneficiary_bank_address"] = req.headers.beneficiary_bank_address || "";
      detokenizeData["valid_until_date"] = req.headers.valid_until_date || "";
      detokenizeData["claim_date"] = req.headers.claim_date || "";
      detokenizeData["place_of_expiry"] = req.headers.place_of_expiry || "";
      detokenizeData["guarantee_wording"] = req.headers.guarantee_wording || "";
      detokenizeData["margin_percentage"] = req.headers.margin_percentage || "";
      detokenizeData["exchange_rate"] = req.headers.exchange_rate || "";
      detokenizeData["margin_amount_inr"] = req.headers.margin_amount_inr || "";
      detokenizeData["commission_rate_pa"] = req.headers.commission_rate_pa || "";
      detokenizeData["est_tenor_days"] = req.headers.est_tenor_days || "";
      detokenizeData["est_commission_inr"] = req.headers.est_commission_inr || "";
      detokenizeData["est_total_deposit_inr"] = req.headers.est_total_deposit_inr || "";
      detokenizeData["charges_dtl"] = req.headers.charges_dtl || "";
      detokenizeData["additional_dtl"] = req.headers.additional_dtl || "";
      detokenizeData["trs_created_date"] = req.headers.trs_created_date || "";
      detokenizeData["trs_created_by"] = req.headers.trs_created_by || "";
      detokenizeData["trs_modified_date"] = req.headers.trs_modified_date || "";
      detokenizeData["trs_modified_by"] = req.headers.trs_modified_by || "";
      detokenizeData["trs_process_id"] = req.headers.trs_process_id || "";
      detokenizeData["trs_access_profile"] = req.headers.trs_access_profile || "";
      detokenizeData["trs_org_grp_code"] = req.headers.trs_org_grp_code || "";
      detokenizeData["trs_org_code"] = req.headers.trs_org_code || "";
      detokenizeData["trs_role_grp_code"] = req.headers.trs_role_grp_code || "";
      detokenizeData["trs_role_code"] = req.headers.trs_role_code || "";
      detokenizeData["trs_ps_grp_code"] = req.headers.trs_ps_grp_code || "";
      detokenizeData["trs_ps_code"] = req.headers.trs_ps_code || "";
      detokenizeData["trs_sub_org_grp_code"] = req.headers.trs_sub_org_grp_code || "";
      detokenizeData["trs_sub_org_code"] = req.headers.trs_sub_org_code || "";
      detokenizeData["trs_locked_by"] = req.headers.trs_locked_by || "";
      detokenizeData["trs_locked_time"] = req.headers.trs_locked_time || "";
      detokenizeData["trs_tenant_id"] = req.headers.trs_tenant_id || "";
      detokenizeData["trs_app_code"] = req.headers.trs_app_code || "";
      detokenizeData["trs_product_code"] = req.headers.trs_product_code || "";
      detokenizeData["trs_event_process_status"] = req.headers.trs_event_process_status || "";
      detokenizeData["trs_event_status"] = req.headers.trs_event_status || "";
      detokenizeData["trs_token_id"] = req.headers.trs_token_id || "";
      detokenizeData["trs_version"] = req.headers.trs_version || "";
    Object.keys(detokenizeData).forEach(key => {
      if (detokenizeData[key] === "") {
        delete detokenizeData[key];
      }
    });
    //await this.ufservice.introspectToken(authHeader,"",token);
    const result = await this.bg_application_dtlService.findLast(token, detokenize,detokenizeData,req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }

  @Post('/getlockbyid')
  @ApiBearerAuth('JWT-auth')
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Get record by id and lock it',
    description: 'Fetch a record by id and update trs_locked_by and trs_locked_time with current user and time',
  })
  async getLockById(@Body('key') key: string, @Body('value') value: any, @Req() req: any) {
    const token: string = req.headers.authorization.split(' ')[1];
    const result = await this.bg_application_dtlService.getLockById(key, value, token);
    return plainToInstance(bg_application_dtlEntity, result);
  }

  @Post('/unlockbyid')
  @ApiBearerAuth('JWT-auth')
  @ApiOkResponse({ type: Object })
  @ApiOperation({
    summary: 'Unlock a record by id',
    description: 'Clear trs_locked_by and trs_locked_time for a record and remove from tam_transaction_locks',
  })
  async releaseLockById(@Body('key') key: string, @Body('value') value: any, @Req() req: any) {
    const token: string = req.headers.authorization.split(' ')[1];
    const result = await this.bg_application_dtlService.releaseLockById(key, value, token);
    return result;
  }

  @Post('/createMany')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBody({ type: Createbg_application_dtlDto, isArray: true })
  @ApiCreatedResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Create multiple records',
    description: 'Create multiple records for the bg_application_dtl table',
  })
  async createMany(
    @Headers('xDetokenize') detokenize: string,
    @Headers() authHeader: string,
    @Body() createbg_application_dtlDtos: Createbg_application_dtlDto[],
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    const result = await this.bg_application_dtlService.createMany(createbg_application_dtlDtos, token, detokenize, {}, req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }

  @Patch('/updateMany')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBody({ type: Updatebg_application_dtlDto, isArray: true })
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Update multiple records',
    description: 'Update multiple records for the bg_application_dtl table',
  })
  async updateMany(
    @Headers('xDetokenize') detokenize: string,
    @Headers() authHeader: string,
    @Body() updatebg_application_dtlDtos: Updatebg_application_dtlDto[],
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    const result = await this.bg_application_dtlService.updateMany(updatebg_application_dtlDtos, token, detokenize, {}, req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }

  @Delete('/deleteMany')
  @ApiBearerAuth('JWT-auth')
  @ApiHeader({ name: 'xDetokenize', required: false })
  @ApiBody({
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          bgad_id: { type: 'bigint' },
        },
        required: ['bgad_id'],
      },
    },
  })
  @ApiOkResponse({ type: bg_application_dtlEntity, isArray: true })
  @ApiOperation({
    summary: 'Delete multiple records',
    description: 'Delete multiple records from the bg_application_dtl table',
  })
  async deleteMany(
    @Headers('xDetokenize') detokenize: string,
    @Headers() authHeader: string,
    @Body() ids: { bgad_id: bigint }[],
    @Req() req: any) {
    const token = req.headers?.authorization?.split(' ')[1];
    const result = await this.bg_application_dtlService.deleteMany(ids, token, detokenize, {}, req.authContext);
    return plainToInstance(bg_application_dtlEntity, result);
  }
}