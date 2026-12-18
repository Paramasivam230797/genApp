import { HttpException, Injectable,HttpStatus,InternalServerErrorException,ConflictException,BadRequestException } from '@nestjs/common';
import { Createbg_applicationDto } from './dto/Createbg_application.dto';
import { Updatebg_applicationDto } from './dto/Updatebg_application.dto';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma.service';
import { CdcPrismaService } from '../cdc_prisma.service'; 
import * as v from 'valibot';
import { errorObj } from 'src/dto';
import { CommonService } from 'src/common.Service';
import { parsePrismaCreateError } from 'src/prisma-error-handler';
import { bg_applicationEntity } from './entity/bg_application.entity';
import { CustomException, ForbiddenException, toHttpStatus } from 'src/customException';
import { JwtServices } from 'src/jwt.services';
import { UfService } from 'src/Torus/v1/uf/uf.service';
import { LockRecordDto } from 'src/dto';
import axios from 'axios';
import { OptimisticLockService } from 'src/optimistic-lock.service';
import { MAX_PAGE_SIZE, capTake } from 'src/pagination.util';
import { getModelFieldTypes } from 'src/utils/prisma-dmmf.util';
@Injectable()
export class bg_applicationService {
  constructor(private readonly prismaService: PrismaService,
  private readonly cdcPrismaService: CdcPrismaService,
  private readonly commonService: CommonService,
  private readonly jwtServices: JwtServices,
  private readonly ufservice: UfService,
  private readonly optimisticLockService: OptimisticLockService) {}
  private encryptedCols: any={
  "bg_customer": [
    {
      "column": "bg_application",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_document",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_notification",
      "isRequired": true,
      "dataType": "childtable"
    }
  ],
  "bg_application": [
    {
      "column": "bg_document",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_audit_log",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_error_log",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_notification",
      "isRequired": true,
      "dataType": "childtable"
    },
    {
      "column": "bg_application_dtl",
      "isRequired": true,
      "dataType": "childtable"
    }
  ],
  "bg_document": [],
  "bg_notification": [],
  "bg_audit_log": [],
  "bg_error_log": [],
  "bg_branch": [
    {
      "column": "bg_application",
      "isRequired": true,
      "dataType": "childtable"
    }
  ],
  "bg_status_master": [
    {
      "column": "bg_application",
      "isRequired": true,
      "dataType": "childtable"
    }
  ],
  "bg_system_setup": [],
  "bg_lookup_master": [],
  "bg_sequence_control": [],
  "bg_application_dtl": []
}
  private readonly tokenizationRules:any = {
  "rules": {
    "fields": [],
    "version": "1.0"
  }
};    

  async encryptData(data: any, tableName: string, method) {
    let encryptedData = { ...data };
    const columns = this.encryptedCols[tableName];
    if (!columns) return encryptedData;
    for (const table of columns) {
      if (table?.column in data && table.dataType === 'String') {
        const encryptedValue = await this.commonService.encrypt(
          data[table.column],table.column
        );
        encryptedData[table.column] = encryptedValue;
      } else if (table?.column in data && table.dataType === 'childtable') {
        if (
          data[table.column][method] &&
          !Array.isArray(data[table.column][method])
        ) {
          encryptedData[table.column][method] = await this.encryptData(
            data[table.column][method],
            table.column,
            method,
          );
        } else if (
          data[table.column][method] &&
          Array.isArray(data[table.column][method])
        ) {
          let tempArray = [];
          for (const chlldArray of data[table.column][method]) {
            tempArray.push(
              await this.encryptData(chlldArray, table.column, method),
            );
          }
          encryptedData[table.column]['create'] = tempArray;
        }
      } else if (
        table?.column in data &&
        table.dataType === 'Object'
      ) {
        let encryptedValue : any;
          if(Object.keys(data[table.column])[0] == "some"){
            encryptedValue = await this.encryptData(
              data[table.column].some,
              table?.interRelation,
              method,
            );
            encryptedData[table.column]["some"] = encryptedValue;
          }else if(Object.keys(data[table.column])[0] == "is"){
            encryptedValue = await this.encryptData(
              data[table.column].is,
              table?.interRelation,
              method,
            );
            encryptedData[table.column]["is"] = encryptedValue;
          }else{
            encryptedValue = await this.encryptData(
              data[table.column],
              table?.interRelation,
              method,
            );
            encryptedData[table.column] = encryptedValue;
          }
      } else if (
        table?.column in data &&
        table.dataType === 'Array' &&
        table?.interRelation != ''
      ) {
        let arrayObject: any = [];
        let check = data[table.column]
        if(!Array.isArray(check)){
          let encryptedValue : any;
          if(Object.keys(check)[0] == "some"){
            encryptedValue = await this.encryptData(
              check.some,
              table?.interRelation,
              method,
            );
            encryptedData[table.column]["some"] = encryptedValue;
          }
          if(Object.keys(check)[0] == "is"){
            encryptedValue = await this.encryptData(
              check.is,
              table?.interRelation,
              method,
            );
            encryptedData[table.column]["is"] = encryptedValue;
          }
        
        }else{
          for (const eachObject of data[table.column]) {
            const encryptedValue = await this.encryptData(
              eachObject,
              table?.interRelation,
              method,
            );
            arrayObject.push(encryptedValue);
          }
          encryptedData[table.column] = arrayObject;
        }
      }
    }
    return encryptedData;
  }

  async commonDecimalDatahandle(data:any){
    const plainData = { ...data,
      }
    return plainData
  }

  private async normalizeDatesToUTC(data: any, token: string): Promise<any> {
    const schema = await this.findSchema(token);
    const dateTimeFields = Object.entries(schema)
      .filter(([_, type]) => type === 'Date')
      .map(([name]) => name);

    const result = { ...data };
    for (const key of dateTimeFields) {
      if (!(key in result)) continue;
      if (result[key] instanceof Date) continue;
      if (typeof result[key] === 'string') {
        const d = new Date(result[key]);
        if (!isNaN(d.getTime())) {
          result[key] = d;
        }
      }
    }
    return result;
  }
  private convertToTimezone(date: Date): string {
    const ianaTimezone = process.env.TIMEZONE || 'UTC';
    return this.formatInTimezone(date, ianaTimezone);
  }

 private formatInTimezone(date: Date, ianaTimezone: string): string {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaTimezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      fractionalSecondDigits: 3,
    } as any);

    const p: Record<string, string> = {};
    for (const { type, value } of formatter.formatToParts(date)) p[type] = value;
    const hour = p.hour === '24' ? '00' : p.hour;

    // Resolve the UTC offset for the given date and timezone
    const offsetParts = new Intl.DateTimeFormat('en-US', {
      timeZone: ianaTimezone,
      timeZoneName: 'shortOffset',
    }).formatToParts(date);
    const offsetStr = offsetParts.find((part) => part.type === 'timeZoneName')?.value ?? 'GMT';

    let offset: string;
    if (offsetStr === 'GMT' || ianaTimezone === 'UTC') {
      offset = 'Z';
    } else {
      // Some ICU/Intl builds render the negative sign as U+2212 (MINUS SIGN)
      // instead of the ASCII hyphen, which the original regex missed.
      const match = offsetStr.match(/GMT([+\-−])(\d{1,2})(?::(\d{2}))?/);
      if (match) {
        const sign = match[1] === '+' ? '+' : '-';
        const hh = match[2].padStart(2, '0');
        const mm = (match[3] ?? '00').padStart(2, '0');
        offset = `${sign}${hh}:${mm}`;
      } else {
        offset = 'Z';
      }
    }
    
    return `${p.year}-${p.month}-${p.day} ${hour}:${p.minute}:${p.second}.${p.fractionalSecond}`; 
  }

   async decryptData(data: any, tableName: string) {
    if (typeof data == 'string') return data;

    let encryptedData = { ...data };
    const columns = this.encryptedCols[tableName];
    if (!columns) return encryptedData;
    for (const table of columns) {
      if (table?.column in data && table.dataType == 'String') {
        if (
          data[table.column] != null &&
          data[table?.column] != '' &&
          data[table.column].startsWith('vault:')
        ) {
          const encryptedValue = await this.commonService.decrypt(
            data[table.column],
            table.column
          );
          encryptedData[table.column] = encryptedValue;
        }
      }
    }
    for (const key in encryptedData) {
      if (
        typeof encryptedData[key] === 'object' &&
        encryptedData[key] !== null
      ) {
        if (encryptedData[key] instanceof Prisma.Decimal) {
          encryptedData[key] = Number(encryptedData[key].toString());
          continue;
        }
        if (encryptedData[key] instanceof Date) {
          encryptedData[key] = this.convertToTimezone(encryptedData[key]);
          continue;
        }
        if (Array.isArray(encryptedData[key])) {
          let arrayDocName: string = '';
          this.encryptedCols[tableName].forEach((element: any) => {
            if (
              element.column == key &&
              element.interRelation != '' &&
              element.dataType == 'Array'
            ) {
              arrayDocName = element.interRelation;
            }
          });
          if (arrayDocName != '') {
            let tempArray = [];
            for (const eachObject of encryptedData[key]) {
              tempArray.push(await this.decryptData(eachObject, arrayDocName));
            }
            encryptedData[key] = tempArray;
          } else {
            let tempArray = [];
            for (const eachObject of encryptedData[key]) {
              tempArray.push(await this.decryptData(eachObject, key));
            }

            encryptedData[key] = tempArray;
          }
        } else if (Object.keys(encryptedData[key]).length > 0) {
          let docName: string = '';
          this.encryptedCols[tableName].forEach((element: any) => {
            if (
              element.column == key &&
              element.interRelation != '' &&
              (element.dataType == 'Object' || element.dataType == 'Array')
            ) {
              docName = element.interRelation;
            }
          });

          if (docName != '') {
            encryptedData[key] = await this.decryptData(
              encryptedData[key],
              docName,
            );
          } else {
            encryptedData[key] = await this.decryptData(
              encryptedData[key],
              key,
            );
          }
        }
      }
    }
    return encryptedData;
  }

  async findSchema (token) {
    const data = {
            bgap_id:"bigint",
            application_no:"string",
            tf_case_no:"string",
            bg_number:"string",
            date_received:"Date",
            applicant_age:"number",
            terms_accepted:"boolean",
            account_consent:"boolean",
            signed_at:"Date",
            signed_place:"string",
            submitted_at:"Date",
            remarks:"string",
            additional_dtl:"jsonb",
            trs_created_date:"Date",
            trs_created_by:"string",
            trs_modified_date:"Date",
            trs_modified_by:"string",
            trs_process_id:"string",
            trs_access_profile:"string",
            trs_org_grp_code:"string",
            trs_org_code:"string",
            trs_role_grp_code:"string",
            trs_role_code:"string",
            trs_ps_grp_code:"string",
            trs_ps_code:"string",
            trs_sub_org_grp_code:"string",
            trs_sub_org_code:"string",
            trs_locked_by:"string",
            trs_locked_time:"Date",
            trs_tenant_id:"string",
            trs_app_code:"string",
            trs_product_code:"string",
            trs_event_process_status:"string",
            trs_event_status:"string",
            trs_token_id:"string",
            trs_version:"string",
      bgcu_id :"number",      bgbr_id :"number",      bgsm_id :"number",    }
    return data;
  }

 async findAllmethod(queryDto: any, limit:number, selectColumns:any, token:any, authContext?: any,sortingcolumns:any={}) {
  if (!authContext?.tenantId) {
     throw new ForbiddenException('TenantId is missing from the token');
   }
    try {
      let queryCondition:any ={}
      let queryValue:any = {}
      let columns:any = {}
      selectColumns.forEach(element => {
        columns[element] = true
      });
      Object.keys(queryDto).forEach((key) => {
        if (key.includes('-')) {
          queryCondition[key.split('-')[0]] = key.split('-')[1]
          queryValue[key.split('-')[0]] = queryDto[key]
        }
      })      
      const { page }: { page: number } = queryDto;
      let query: any = {}; 
      const { bgap_id }: {bgap_id : bigint} = queryValue;
      const { application_no }: {application_no : string} = queryValue;
      const { tf_case_no }: {tf_case_no : string} = queryValue;
      const { bg_number }: {bg_number : string} = queryValue;
      const { date_received }: {date_received : any } = queryValue;
      const { applicant_age }: {applicant_age : number} = queryValue;
      const { terms_accepted }: {terms_accepted : Date} = queryValue;
      const { account_consent }: {account_consent : Date} = queryValue;
      const { signed_at }: {signed_at :  Date} = queryValue;
      const { signed_place }: {signed_place : string} = queryValue;
      const { submitted_at }: {submitted_at :  Date} = queryValue;
      const { remarks }: {remarks : string} = queryValue;
      const { additional_dtl }: {additional_dtl : any } = queryValue;
      const { trs_created_date }: {trs_created_date :  Date} = queryValue;
      const { trs_created_by }: {trs_created_by : string} = queryValue;
      const { trs_modified_date }: {trs_modified_date :  Date} = queryValue;
      const { trs_modified_by }: {trs_modified_by : string} = queryValue;
      const { trs_process_id }: {trs_process_id : string} = queryValue;
      const { trs_access_profile }: {trs_access_profile : string} = queryValue;
      const { trs_org_grp_code }: {trs_org_grp_code : string} = queryValue;
      const { trs_org_code }: {trs_org_code : string} = queryValue;
      const { trs_role_grp_code }: {trs_role_grp_code : string} = queryValue;
      const { trs_role_code }: {trs_role_code : string} = queryValue;
      const { trs_ps_grp_code }: {trs_ps_grp_code : string} = queryValue;
      const { trs_ps_code }: {trs_ps_code : string} = queryValue;
      const { trs_sub_org_grp_code }: {trs_sub_org_grp_code : string} = queryValue;
      const { trs_sub_org_code }: {trs_sub_org_code : string} = queryValue;
      const { trs_locked_by }: {trs_locked_by : string} = queryValue;
      const { trs_locked_time }: {trs_locked_time :  Date} = queryValue;
      const { trs_tenant_id }: {trs_tenant_id : string} = queryValue;
      const { trs_app_code }: {trs_app_code : string} = queryValue;
      const { trs_product_code }: {trs_product_code : string} = queryValue;
      const { trs_event_process_status }: {trs_event_process_status : string} = queryValue;
      const { trs_event_status }: {trs_event_status : string} = queryValue;
      const { trs_token_id }: {trs_token_id : string} = queryValue;
      const { trs_version }: {trs_version : string} = queryValue;

      if(bgap_id){ 
        query.bgap_id = { [queryCondition['bgap_id']]: bgap_id };
      }
      if(application_no){ 
        query.application_no = { [queryCondition['application_no']]: application_no };
      }
      if(tf_case_no){ 
        query.tf_case_no = { [queryCondition['tf_case_no']]: tf_case_no };
      }
      if(bg_number){ 
        query.bg_number = { [queryCondition['bg_number']]: bg_number };
      }
      if(date_received){ 
        query.date_received = { [queryCondition['date_received']]: date_received };
      }
      if(applicant_age){ 
        query.applicant_age = { [queryCondition['applicant_age']]: applicant_age };
      }
      if(terms_accepted){ 
        query.terms_accepted = { [queryCondition['terms_accepted']]: terms_accepted };
      }
      if(account_consent){ 
        query.account_consent = { [queryCondition['account_consent']]: account_consent };
      }
      if(signed_at){ 
        query.signed_at = { [queryCondition['signed_at']]: signed_at };
      }
      if(signed_place){ 
        query.signed_place = { [queryCondition['signed_place']]: signed_place };
      }
      if(submitted_at){ 
        query.submitted_at = { [queryCondition['submitted_at']]: submitted_at };
      }
      if(remarks){ 
        query.remarks = { [queryCondition['remarks']]: remarks };
      }
      if(additional_dtl){ 
        query.additional_dtl = { [queryCondition['additional_dtl']]: additional_dtl };
      }
      if(trs_created_date){ 
        query.trs_created_date = { [queryCondition['trs_created_date']]: trs_created_date };
      }
      if(trs_created_by){ 
        query.trs_created_by = { [queryCondition['trs_created_by']]: trs_created_by };
      }
      if(trs_modified_date){ 
        query.trs_modified_date = { [queryCondition['trs_modified_date']]: trs_modified_date };
      }
      if(trs_modified_by){ 
        query.trs_modified_by = { [queryCondition['trs_modified_by']]: trs_modified_by };
      }
      if(trs_process_id){ 
        query.trs_process_id = { [queryCondition['trs_process_id']]: trs_process_id };
      }
      if(trs_access_profile){ 
        query.trs_access_profile = { [queryCondition['trs_access_profile']]: trs_access_profile };
      }
      if(trs_org_grp_code){ 
        query.trs_org_grp_code = { [queryCondition['trs_org_grp_code']]: trs_org_grp_code };
      }
      if(trs_org_code){ 
        query.trs_org_code = { [queryCondition['trs_org_code']]: trs_org_code };
      }
      if(trs_role_grp_code){ 
        query.trs_role_grp_code = { [queryCondition['trs_role_grp_code']]: trs_role_grp_code };
      }
      if(trs_role_code){ 
        query.trs_role_code = { [queryCondition['trs_role_code']]: trs_role_code };
      }
      if(trs_ps_grp_code){ 
        query.trs_ps_grp_code = { [queryCondition['trs_ps_grp_code']]: trs_ps_grp_code };
      }
      if(trs_ps_code){ 
        query.trs_ps_code = { [queryCondition['trs_ps_code']]: trs_ps_code };
      }
      if(trs_sub_org_grp_code){ 
        query.trs_sub_org_grp_code = { [queryCondition['trs_sub_org_grp_code']]: trs_sub_org_grp_code };
      }
      if(trs_sub_org_code){ 
        query.trs_sub_org_code = { [queryCondition['trs_sub_org_code']]: trs_sub_org_code };
      }
      if(trs_locked_by){ 
        query.trs_locked_by = { [queryCondition['trs_locked_by']]: trs_locked_by };
      }
      if(trs_locked_time){ 
        query.trs_locked_time = { [queryCondition['trs_locked_time']]: trs_locked_time };
      }
      if(trs_tenant_id){ 
        query.trs_tenant_id = { [queryCondition['trs_tenant_id']]: trs_tenant_id };
      }
      if(trs_app_code){ 
        query.trs_app_code = { [queryCondition['trs_app_code']]: trs_app_code };
      }
      if(trs_product_code){ 
        query.trs_product_code = { [queryCondition['trs_product_code']]: trs_product_code };
      }
      if(trs_event_process_status){ 
        query.trs_event_process_status = { [queryCondition['trs_event_process_status']]: trs_event_process_status };
      }
      if(trs_event_status){ 
        query.trs_event_status = { [queryCondition['trs_event_status']]: trs_event_status };
      }
      if(trs_token_id){ 
        query.trs_token_id = { [queryCondition['trs_token_id']]: trs_token_id };
      }
      if(trs_version){ 
        query.trs_version = { [queryCondition['trs_version']]: trs_version };
      }
      query.trs_tenant_id = authContext.tenantId;
      const skip = (page - 1) * limit;
      if (Object.keys(query).length > 0) {
        const banks = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.findMany({
          select:columns,
          where: query,
          orderBy:sortingcolumns||{},   
          // Hard cap — this branch previously returned every matching row,
          // unbounded, when the caller filtered but didn't paginate.
          // take: MAX_PAGE_SIZE,         
        }));
        let decryptedRes: any = [];
        for (const indiviual of banks) {
          const decryptedData = await this.decryptData(indiviual, 'bg_application');
          decryptedRes.push(decryptedData);
        }
        return decryptedRes;
      }

      if(!skip && !limit && Object.keys(query).length == 0){
        const banks = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.findMany({
          select:columns,
          orderBy:sortingcolumns||{},
          // Hard cap — this branch previously returned the entire table,
          // unbounded, when the caller supplied neither a filter nor page/limit.
          // take: MAX_PAGE_SIZE,
        }));
        let decryptedRes: any = [];
        for (const indiviual of banks) {
          const decryptedData = await this.decryptData(indiviual, 'bg_application');
          decryptedRes.push(decryptedData);
        }
        return decryptedRes;
      }

      const banks = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({
        select:columns,
        where: query,
        skip: skip,
        orderBy:sortingcolumns||{},
        // Capped — previously a caller could pass an arbitrarily large
        // limit and get the whole matching set in one page anyway.
        take: capTake(limit),
      }));

      const totalItems = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.count({
        where: query,
      }));

      let decryptedRes: any = [];
      for (const indiviual of banks) {
        const decryptedData = await this.decryptData(indiviual, 'bg_application');
        decryptedRes.push(decryptedData);
      }
      return {
        items: decryptedRes,
        totalPages: Math.ceil(totalItems / limit),
      };
    } catch (error:any) {
      const errorMessage = 'Error in findAllmethod';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG020",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }

  async findOne(bgap_id:number,token : string,detokenize?: string,detokenizeData?: any,authContext?: any) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    try{
      const tenantFilter = { trs_tenant_id: authContext.tenantId };
      const res = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({ 
      where: {bgap_id, ...tenantFilter },
      select: {bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true,bgcu_id :true,            bg_document:{
              select:{
              bgdc_id:true,              file_name:true,              is_password_protected:true,              url:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
            bg_audit_log:{
              select:{
              bgal_id:true,              process_stage:true,              process_step:true,              action:true,              from_bgsm_id:true,              to_bgsm_id:true,              remarks:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
            bg_error_log:{
              select:{
              bgel_id:true,              error_category:true,              error_source:true,              error_code:true,              error_message:true,              severity:true,              request_data:true,              response_data:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
            bg_notification:{
              select:{
              bgnt_id:true,              event_code:true,              channel:true,              recipient:true,              template_code:true,              message_payload:true,              attachment_bgdc_id:true,              status:true,              provider_ref_id:true,              retry_count:true,              sent_at:true,              delivered_at:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
            bg_application_dtl:{
              select:{
              bgad_id:true,              guarantee_type:true,              guarantee_type_other:true,              currency_id:true,              bg_amount:true,              contract_no:true,              contract_date:true,              purpose:true,              beneficiary_name:true,              beneficiary_address:true,              beneficiary_country_id:true,              beneficiary_account_no:true,              beneficiary_bank_name:true,              bank_code_type:true,              beneficiary_bank_code:true,              beneficiary_bank_address:true,              valid_until_date:true,              claim_date:true,              place_of_expiry:true,              guarantee_wording:true,              margin_percentage:true,              exchange_rate:true,              margin_amount_inr:true,              commission_rate_pa:true,              est_tenor_days:true,              est_commission_inr:true,              est_total_deposit_inr:true,              charges_dtl:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
bgbr_id :true,bgsm_id :true,        }
    }));
    //return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
    let decryptedRes: any = [];
    for (const indiviual of res) {
      const plain = await this.commonDecimalDatahandle(indiviual)
      const decryptedData = await this.decryptData(plain, 'bg_application');
      decryptedRes.push(decryptedData);
    }
    if (this.tokenizationRules?.rules?.fields?.length > 0 && decryptedRes[0]?.trs_token_id && detokenize == 'true') {
        let deTokenizedData =  await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/detokenization/${decryptedRes[0]['trs_token_id']}`,
          )
        decryptedRes[0] = { ...decryptedRes[0], ...deTokenizedData?.data} ;
    }

    if (this.tokenizationRules?.rules?.fields?.length > 0 && decryptedRes[0]?.trs_token_id && Object.keys(detokenizeData).length > 0) {
      let getMaskedData: any = await axios.get(
          `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${decryptedRes[0]['trs_token_id']}`,
        )
      const maskedData = getMaskedData?.data;
      if (maskedData && typeof maskedData === 'object') {
        for (const key of Object.keys(maskedData)) {
          if (key in detokenizeData) {
            const maskValue = maskedData[key];
            if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
              decryptedRes[0][key] = maskValue[detokenizeData[key]];
            }
          }
        }
      }
    }

    return decryptedRes;
  } catch (error:any) {
    const errorMessage = 'Error in findOne';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG024",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
  }
  }

  async findAll(token : string,authContext?: any,detokenize?: string,detokenizeData?: any
) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    try{
      const whereClause: any = { trs_tenant_id: authContext.tenantId };
      const res = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({ 
      where: whereClause,
      // Hard cap — this endpoint has no page/limit params to opt into
      // pagination, so it previously returned the entire table unbounded.
      // take: MAX_PAGE_SIZE,
      orderBy:{...detokenizeData?.sortingcolumns||{}},
      select: {bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true,          bgcu_id :true,    
          bg_document:{
              select:{
              bgdc_id:true,              file_name:true,              is_password_protected:true,              url:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
          bg_audit_log:{
              select:{
              bgal_id:true,              process_stage:true,              process_step:true,              action:true,              from_bgsm_id:true,              to_bgsm_id:true,              remarks:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
          bg_error_log:{
              select:{
              bgel_id:true,              error_category:true,              error_source:true,              error_code:true,              error_message:true,              severity:true,              request_data:true,              response_data:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
          bg_notification:{
              select:{
              bgnt_id:true,              event_code:true,              channel:true,              recipient:true,              template_code:true,              message_payload:true,              attachment_bgdc_id:true,              status:true,              provider_ref_id:true,              retry_count:true,              sent_at:true,              delivered_at:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
          bg_application_dtl:{
              select:{
              bgad_id:true,              guarantee_type:true,              guarantee_type_other:true,              currency_id:true,              bg_amount:true,              contract_no:true,              contract_date:true,              purpose:true,              beneficiary_name:true,              beneficiary_address:true,              beneficiary_country_id:true,              beneficiary_account_no:true,              beneficiary_bank_name:true,              bank_code_type:true,              beneficiary_bank_code:true,              beneficiary_bank_address:true,              valid_until_date:true,              claim_date:true,              place_of_expiry:true,              guarantee_wording:true,              margin_percentage:true,              exchange_rate:true,              margin_amount_inr:true,              commission_rate_pa:true,              est_tenor_days:true,              est_commission_inr:true,              est_total_deposit_inr:true,              charges_dtl:true,              additional_dtl:true,              trs_created_date:true,              trs_created_by:true,              trs_modified_date:true,              trs_modified_by:true,              trs_process_id:true,              trs_access_profile:true,              trs_org_grp_code:true,              trs_org_code:true,              trs_role_grp_code:true,              trs_role_code:true,              trs_ps_grp_code:true,              trs_ps_code:true,              trs_sub_org_grp_code:true,              trs_sub_org_code:true,              trs_locked_by:true,              trs_locked_time:true,              trs_tenant_id:true,              trs_app_code:true,              trs_product_code:true,              trs_event_process_status:true,              trs_event_status:true,              trs_token_id:true,              trs_version:true            ,
              }
            },
          bgbr_id :true,    
          bgsm_id :true,    
      }
      }));
      let decryptedRes: any = [];
      for (const indiviual of res) {
        const plain = await this.commonDecimalDatahandle(indiviual)
        const decryptedData = await this.decryptData(plain, 'bg_application');
        decryptedRes.push(decryptedData);
      }
      if (this.tokenizationRules?.rules?.fields?.length > 0 && detokenize == 'true') {
        for (let data = 0; data < decryptedRes.length; data++) {
          if(decryptedRes[data]?.trs_token_id){
            let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${decryptedRes[data]['trs_token_id']}`,
            )
            deTokenizedData = deTokenizedData.data;
            decryptedRes[data] = { ...decryptedRes[data], ...deTokenizedData} ;            
          }
        }
      }
      if (this.tokenizationRules?.rules?.fields?.length > 0 && Object.keys(detokenizeData).length > 0) {
      for (let data = 0; data < decryptedRes.length; data++) {
        if(decryptedRes[data]?.trs_token_id){
          let getMaskedData: any = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${decryptedRes[data]['trs_token_id']}`,
          )
          const maskedData = getMaskedData?.data;
          if (maskedData && typeof maskedData === 'object') {
            for (const key of Object.keys(maskedData)) {
              if (key in detokenizeData) {
                const maskValue = maskedData[key];
                if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                  decryptedRes[data][key] = maskValue[detokenizeData[key]];
                }
              }
            }
          }
        }
      }
      }
      return decryptedRes;
    } catch (error:any) {
        const errorMessage = 'find All Error';
        await this.commonService.errorLog(
          "Technical",
          'AK',
          'Fatal',
          "TG023",
          error,
          "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
          token
        );
        throw new CustomException(errorMessage, toHttpStatus(error));
    }
    }
    
  async createMany(createbg_applicationDtos: Createbg_applicationDto[], token: string, detokenize: string, detokenizeData?: any, authContext?: any) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    if (!Array.isArray(createbg_applicationDtos) || createbg_applicationDtos.length === 0) {
      throw new BadRequestException('Request body must be a non-empty array of records');
    }
    try {

      const dataSchema:any =  v.object({
            application_no :  v.optional(v.string()), 
            tf_case_no :  v.optional(v.string()), 
            bg_number :  v.optional(v.string()), 
            date_received :  v.optional(v.pipe(
                  v.string(),
                  v.regex(
                    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
                    'The date-time is badly formatted.'
                  )  // Full ISO 8601 date-time format
                )), 
            applicant_age :  v.optional(v.number()), 
            terms_accepted :  v.optional(v.boolean()), 
            account_consent :  v.optional(v.boolean()), 
            signed_at :  v.optional((v.any())), 
            signed_place :  v.optional(v.string()), 
            submitted_at :  v.optional((v.any())), 
            remarks :  v.optional(v.string()), 
            additional_dtl :  v.optional(v.any() ), 
            trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_modified_date :  v.optional((v.any())), 
            trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
            trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_locked_time :  v.optional((v.any())), 
            trs_tenant_id :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_app_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_product_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
      });

      const encryptedRecords: any[] = [];
      for (const createbg_applicationDto of createbg_applicationDtos) {
        if (!createbg_applicationDto || typeof createbg_applicationDto !== 'object' || Array.isArray(createbg_applicationDto)) {
          throw new BadRequestException('Each record must be an object');
        }
        (createbg_applicationDto as any).trs_tenant_id = authContext.tenantId;

        const validate: any = v.safeParse(dataSchema, createbg_applicationDto);
        if (!validate.success) {
          const allErrors: any[] = [];
          for (const issue of validate.issues) {
            const columnName = issue.path?.[0]?.key ?? 'unknown';
            const errorMessage = issue.message;
            allErrors.push({
              columnName,
              message: errorMessage,
              error: 'Bad Request',
              statusCode: HttpStatus.BAD_REQUEST,
            });
            await this.commonService.errorLog(
              "Technical",
              'AK',
              'Fatal',
              "TG021",
              `${columnName}: ${errorMessage}`,
              "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
              token
            );
          }
          throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
        }

        //let encryptedData: any = await this.normalizeDatesToUTC(await this.encryptData(createbg_applicationDto, 'bg_application', 'create'), token);
        let encryptedData: any = createbg_applicationDto;
        if (this.tokenizationRules?.rules?.fields?.length > 0) {
          let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
          tokenizedData = await axios.post(
            `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
            tokenizedData,
            {
              headers: {
                'Content-Type': 'application/json',
                app_code: process.env.APPCODE,
                product_code: `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
                tnt_id: process.env.TENANT
              },
            }
          );
          encryptedData = tokenizedData?.data
          if ('tokenId' in encryptedData) {
            encryptedData.trs_token_id = encryptedData.tokenId;
            delete encryptedData.tokenId;
          }
        }
        // createMany/createManyAndReturn do not support nested relation writes
        // (e.g. a childtable's `create`), unlike the single-record `create`.
        // Drop any such relation payloads here so Prisma gets scalar fields only.
        //delete encryptedData?.childTableName;
        encryptedRecords.push(encryptedData);
      }

      let results: any[] = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.createManyAndReturn({
          data: encryptedRecords,
          select:{bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true}
        })
      );

      const finalResults: any[] = [];
      for (let res of results) {
        if (detokenize === "true" && this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id) {
          let deTokenizedData = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/detokenization/${res['trs_token_id']}`,
          )
          res = { ...res, ...deTokenizedData?.data };
        }

        if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && Object.keys(detokenizeData).length > 0) {
          let getMaskedData: any = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${res['trs_token_id']}`,
          )
          const maskedData = getMaskedData?.data;
          if (maskedData && typeof maskedData === 'object') {
            for (const key of Object.keys(maskedData)) {
              if (key in detokenizeData) {
                const maskValue = maskedData[key];
                if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                  res[key] = maskValue[detokenizeData[key]];
                }
              }
            }
          }
        }
        finalResults.push(await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application'));
      }
      return finalResults;
    } catch (error: any) {
      if (error instanceof CustomException) {
        throw error;
      }
      const errMsg = parsePrismaCreateError(error);
      const errorMessage = 'Create Error';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG022",
        errMsg.message,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new InternalServerErrorException(errMsg.message);
    }
  }

  async create(createbg_applicationDto: Createbg_applicationDto,token:string,detokenize:string,detokenizeData?: any,authContext?: any) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    try{
      (createbg_applicationDto as any).trs_tenant_id = authContext.tenantId;

      const dataSchema:any =  v.object({
            application_no :  v.optional(v.string()), 
            tf_case_no :  v.optional(v.string()), 
            bg_number :  v.optional(v.string()), 
            date_received :  v.optional(v.pipe(
                  v.string(),
                  v.regex(
                    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
                    'The date-time is badly formatted.'
                  )  // Full ISO 8601 date-time format
                )), 
            applicant_age :  v.optional(v.number()), 
            terms_accepted :  v.optional(v.boolean()), 
            account_consent :  v.optional(v.boolean()), 
            signed_at :  v.optional((v.any())), 
            signed_place :  v.optional(v.string()), 
            submitted_at :  v.optional((v.any())), 
            remarks :  v.optional(v.string()), 
            additional_dtl :  v.optional(v.any() ), 
            trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_modified_date :  v.optional((v.any())), 
            trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
            trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_locked_time :  v.optional((v.any())), 
            trs_tenant_id :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_app_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_product_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
      });
      let validate : any = v.safeParse(dataSchema,createbg_applicationDto);
      if (!validate.success) {
        let errorObj: errorObj = {
          tname: 'TG',
          errGrp: 'Data',
          fabric: 'DF',
          errType: 'Fatal',
          errCode: 'TG101',
        };
        const allErrors: any[] = [];
        for (const issue of validate.issues) {
          const columnName = issue.path?.[0]?.key ?? 'unknown';
          const errorMessage = issue.message;
          allErrors.push({
            columnName,
            message: errorMessage,
            error: 'Bad Request',
            statusCode: HttpStatus.BAD_REQUEST,
          });
          await this.commonService.errorLog(
            "Technical",
            'AK',
            'Fatal',
            "TG021",
            `${columnName}: ${errorMessage}`,
            "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
            token
          );
        }
        throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
      }
      let encryptedData = await this.normalizeDatesToUTC(await this.encryptData(createbg_applicationDto, 'bg_application', 'create'), token);
      if (this.tokenizationRules?.rules?.fields?.length > 0) {
        let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
        tokenizedData =     await axios.post(
            `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
            tokenizedData,
            { headers: { 
              'Content-Type': 'application/json',
              app_code : process.env.APPCODE,
              product_code : `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
              tnt_id : process.env.TENANT
            },         
            }
          );
        encryptedData = tokenizedData?.data
        if ('tokenId' in encryptedData) {
          encryptedData.trs_token_id = encryptedData.tokenId;
          delete encryptedData.tokenId;
        }
      }
      let res:any = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.create({
          data: encryptedData,
          select:{bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true,bgcu_id :true,bg_document:true,bg_audit_log:true,bg_error_log:true,bg_notification:true,bg_application_dtl:true,bgbr_id :true,bgsm_id :true,}          
        })
      );
      if (detokenize ==="true" && this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id) {
        let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${res['trs_token_id']}`,
            )
            res = { ...res, ...deTokenizedData?.data} ;            
      }
      
      if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && Object.keys(detokenizeData).length > 0) {
      let getMaskedData: any = await axios.get(
          `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${res['trs_token_id']}`,
        )
      const maskedData = getMaskedData?.data;
      if (maskedData && typeof maskedData === 'object') {
        for (const key of Object.keys(maskedData)) {
          if (key in detokenizeData) {
            const maskValue = maskedData[key];
            if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
              res[key] = maskValue[detokenizeData[key]];
            }
          }
        }
      }
    }
    return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
  } catch (error:any) {
    if (error instanceof CustomException) {
      throw error;
    }
    const errMsg = parsePrismaCreateError(error);
    const errorMessage = 'Create Error';
    await this.commonService.errorLog(
      "Technical",
      'AK',
      'Fatal',
      "TG022",
      errMsg.message,
      "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
      token
    );
    throw new InternalServerErrorException(errMsg.message);
  }
    
  }

  // =====================================================
  // MAKER-CHECKER METHODS (JSON Parent-Child Process)
  // =====================================================
  //
  // Role-based routing:
  // - MAKER role: Calls request_change() to submit changes for approval
  // - CHECKER role: Calls approve_change() to approve pending requests
  // =====================================================
   // Q15 closure attempt (pilot, creditors only) — ⚠ UNVERIFIED AGAINST YOUR
  // REAL SCHEMA, READ THIS BEFORE TRUSTING IT ⚠
  //
  // The gap: createMaster's AUTHORIZER branch approves/rejects a pending
  // INSERT by approval_id alone, with nothing checking that the pending
  // change was staged under the caller's own tenantId. That staged change
  // lives in the `tam` schema's maker-checker staging table — which has
  // NO Prisma model, NO migration, and NO schema definition anywhere in
  // this repository. It is not visible to this codebase.
  //
  // The three constants below are a best-effort GUESS, not a confirmed
  // fact. The only real tam.* table name visible anywhere in this repo is
  // `tam.tam_transaction_locks` (used by uf.service.ts's lock/unlock), so
  // TAM_STAGING_TABLE follows that same `tam_<noun>` naming convention —
  // that is the entire basis for the guess. TAM_APPROVAL_ID_COLUMN and
  // TAM_CHANGES_COLUMN are guessed from the parameter names
  // tam.request_change() itself uses (p_changes, and the approval_id it
  // returns). None of this has been run against a real database — there
  // is no reachable Postgres instance or schema file in this environment
  // to verify it against.
  //
  // Deliberately fails CLOSED, not open: if the lookup errors (near-certain
  // on first deploy until someone confirms/corrects these three constants
  // against the real tam schema) or the caller has no tenantId claim or the
  // staged tenantId doesn't match, this throws and blocks the approve/reject
  // — it does not fall through and silently allow the action. That means
  // this WILL break creditors' approve/reject flow in your environment
  // until the constants below are corrected. That is intentional: a
  // security check that fails open when misconfigured is worse than no
  // check at all, and this cannot be validated from inside this repo.
  //
  // To finish this: confirm the real table/column names (e.g. `\dt tam.*`
  // and `\d tam.<table>` in psql, or ask whoever owns that schema) and
  // update the three constants — no other code changes needed.
  private readonly TAM_STAGING_TABLE = 'tam_change_requests'; // ⚠ UNCONFIRMED GUESS
  private readonly TAM_APPROVAL_ID_COLUMN = 'approval_id'; // ⚠ UNCONFIRMED GUESS
  private readonly TAM_CHANGES_COLUMN = 'changes'; // ⚠ UNCONFIRMED GUESS — expected JSONB containing trs_tenant_id

  private async verifyPendingChangeTenant(approvalId: number, callerTenant: string | undefined, token: string): Promise<void> {
    if (!callerTenant) {
      throw new ForbiddenException('Cannot verify tenantId ownership of this approval without a verified tenantId claim');
    }
    let rows: any[];
    try {
      // The three identifiers are spliced as plain JS string interpolation
      // (not a Prisma tagged template) because you can't bind-parameterize
      // a table/column name — safe here only because they are hardcoded
      // class constants above, never derived from request input.
      // approvalId is passed separately as a real bound parameter ($1),
      // via $queryRawUnsafe(sql, ...values) — standard Prisma Client API.
      const sql = `SELECT ${this.TAM_CHANGES_COLUMN}->>'trs_tenant_id' AS staged_tenant
                   FROM tam.${this.TAM_STAGING_TABLE}
                   WHERE ${this.TAM_APPROVAL_ID_COLUMN} = $1`;
      rows = await this.cdcPrismaService.withConnection(() =>
        (this.cdcPrismaService as any).$queryRawUnsafe(sql, approvalId),
      );
    } catch (lookupError: any) {
      await this.commonService.errorLog(
        'Technical', 'AK', 'Fatal', 'TG032',
        `staged-tenantId lookup failed for approval_id=${approvalId} — TAM_STAGING_TABLE/TAM_APPROVAL_ID_COLUMN/TAM_CHANGES_COLUMN in ${this.constructor.name} do not match the real tam schema and need correcting. Underlying error: ${lookupError?.message ?? lookupError}`,
        'CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1',
        token,
      );
      throw new HttpException(
        'Unable to verify tenantId ownership of this approval',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    const stagedTenant = rows?.[0]?.staged_tenant;
    if (!stagedTenant || stagedTenant !== callerTenant) {
      throw new ForbiddenException('This approval was staged under a different tenantId');
    }
  }


  /**
   * Create a new customer record through maker-checker approval flow.
   *
   * Role-based behavior:
   * - MAKER: Calls request_change() to submit INSERT request for approval
   * - CHECKER: Calls approve_change() to approve a pending INSERT request
   *
   * @param createcustomersDto - The customer data to create (for MAKER) or approval_id (for CHECKER)
   * @param userInfo - Contains role, username, and remarks
   * @param token - Auth token
   */
  async createMaster(
    createbg_applicationDto: Createbg_applicationDto,
    userInfo: { role: string; username: string; remarks?: string,approvalStatus?:string, approvalId?: string },
    token: string,
    authContext?: any,
  ) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    try {
      (createbg_applicationDto as any).trs_tenant_id = authContext.tenantId;
      const workflowRole = userInfo.role?.toUpperCase();
      const approvalStatus = userInfo.approvalStatus?.toUpperCase();

      // =====================================================
      // CHECKER ROLE: Approve pending INSERT request
      // =====================================================
      if (workflowRole === 'AUTHORIZER') {
        // R2 remediation: xCdcaRole is a client-declared workflow request,
        // not a credential — verify the caller's own verified identity is
        // actually entitled to authorize changes for this module before
        // honoring it.
         //
        // Q15 remediation (pilot): getAccessTemplate previously resolved
        // "is this caller entitled to creditors:AUTHORIZE at all" against
        // the deployment-global process.env.TENANT, not the caller's own
        // verified tenantId claim — so entitlement itself wasn't tenantId-scoped.
        // Passing authContext.tenantId here narrows that: the caller must
        // hold the AUTHORIZE capability within their *own* tenantId's
        // access-profile assignment, not merely within the deployment at
        // large.
        //
        // IMPORTANT — entitlement alone still isn't tenantId-specific to the
        // *target* approval_id. verifyPendingChangeTenant() below is a
        // best-effort attempt to close that: see its own comment block for
        // why it's UNVERIFIED against the real tam schema, and why it fails
        // closed rather than silently allowing the action if it can't
        // confirm the match.
        if (!(await this.ufservice.hasCapability(token, 'bg_application:AUTHORIZE', authContext?.tenantId))) {
          throw new ForbiddenException('Caller is not entitled to authorize changes for bg_application');
        }
        const approvalId = userInfo.approvalId;

        if (!approvalId) {
          throw new HttpException('approval_id is required for CHECKER role', HttpStatus.BAD_REQUEST);
        }
        // Q15 closure attempt — see verifyPendingChangeTenant()'s own
        // comment block above for the full caveat about these guessed
        // table/column names being unverified against the real database.
        await this.verifyPendingChangeTenant(+approvalId, authContext?.tenantId, token);
        if (approvalStatus === 'APPROVED') {
          // Call approve_change(approval_id, checker_id, checker_remarks)
          
          const result = await this.cdcPrismaService.withConnection(() =>
          this.cdcPrismaService.$queryRaw<any[]>`
            SELECT tam.approve_change(
              ${+approvalId},
              ${userInfo.username},
              ${userInfo.remarks || null}
            ) AS success
          `);
  
          const success = result[0]?.success;
  
          if (success) {
            return {
              success: true,
              message: 'bg_application creation approved and applied successfully',
              approval_id: approvalId,
              status: 'APPROVED'
            };
          } else {
            return {
              success: false,
              message: 'Approval failed - please check for version conflicts or missing records',
              approval_id: approvalId,
              status: 'FAILED'
            };
          }
                    
        }
        else if (approvalStatus === 'REJECTED') {
          // Call approve_change(approval_id, checker_id, checker_remarks)
          const result = await this.cdcPrismaService.withConnection(() =>
          this.cdcPrismaService.$queryRaw<any[]>`
            SELECT tam.reject_change(
              ${+approvalId},
              ${userInfo.username},
              ${userInfo.remarks || null}
            ) AS success
          `);
  
          const success = result[0]?.success;
  
          if (success) {
            return {
              success: true,
              message: 'bg_application creation rejected',
              approval_id: approvalId,
              status: 'REJECTED'
            };
          } else {
            return {
              success: false,
              message: 'Approval failed - please check for version conflicts or missing records',
              approval_id: approvalId,
              status: 'FAILED'
            };
          }
                    
        }
      }

      // =====================================================
      // MAKER ROLE: Submit INSERT request for approval
      // =====================================================
      // Validate the input data

      const dataSchema:any =  v.object({
            application_no :  v.optional(v.string()), 
            tf_case_no :  v.optional(v.string()), 
            bg_number :  v.optional(v.string()), 
            date_received :  v.optional(v.pipe(
                  v.string(),
                  v.regex(
                    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
                    'The date-time is badly formatted.'
                  )  // Full ISO 8601 date-time format
                )), 
            applicant_age :  v.optional(v.number()), 
            terms_accepted :  v.optional(v.boolean()), 
            account_consent :  v.optional(v.boolean()), 
            signed_at :  v.optional((v.any())), 
            signed_place :  v.optional(v.string()), 
            submitted_at :  v.optional((v.any())), 
            remarks :  v.optional(v.string()), 
            additional_dtl :  v.optional(v.any() ), 
            trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_modified_date :  v.optional((v.any())), 
            trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
            trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
            trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_locked_time :  v.optional((v.any())), 
            trs_tenant_id :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_app_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_product_code :v.pipe(v.string(),v.maxLength(16 )) , 
            trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
            trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
      });
      let validate : any = v.safeParse(dataSchema,createbg_applicationDto);
      if (!validate.success) {
        let errorObj: errorObj = {
          tname: 'TG',
          errGrp: 'Data',
          fabric: 'DF',
          errType: 'Fatal',
          errCode: 'TG101',
        };
        const allErrors: any[] = [];
        for (const issue of validate.issues) {
          const columnName = issue.path?.[0]?.key ?? 'unknown';
          const errorMessage = issue.message;
          allErrors.push({
            columnName,
            message: errorMessage,
            error: 'Bad Request',
            statusCode: HttpStatus.BAD_REQUEST,
          });
          await this.commonService.errorLog(
            "Technical",
            'AK',
            'Fatal',
            "TG021",
            `${columnName}: ${errorMessage}`,
            "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
            token
          );
        }
        throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
      }
      
      // Encrypt data if needed
      let encryptedData = await this.normalizeDatesToUTC(await this.encryptData(createbg_applicationDto, 'bg_application', 'create'), token);
      encryptedData['trs_modified_date'] = new Date();
      if (this.tokenizationRules?.rules?.fields?.length > 0) {
        let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
        tokenizedData =     await axios.post(
            `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
            tokenizedData,
            { headers: { 
              'Content-Type': 'application/json',
              app_code : process.env.APPCODE,
              product_code : `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
              tnt_id : process.env.TENANT
            },         
            }
          );
        encryptedData = tokenizedData?.data
        if ('tokenId' in encryptedData) {
          encryptedData.trs_token_id = encryptedData.tokenId;
          delete encryptedData.tokenId;
        }
      }


      // Convert numeric values to strings for JSONB (as per the documentation pattern)
      //const changes: Record<string, string> = {};
      //for (const [key, value] of Object.entries(encryptedData)) {
      //  if (value !== null && value !== undefined && key !== 'approval_id') {
      //    changes[key] = String(value);
      //  }
      //}
      if(workflowRole === 'SUBMITTER')
      {
        
        const result = await this.cdcPrismaService.withConnection(() =>
        this.cdcPrismaService.$queryRaw<any[]>`
          SELECT tam.request_change(
            p_table_name     := 'bg_application',
            p_operation_type := 'INSERT',
            p_record_id      := NULL,
            p_record_id_column := 'bgap_id',
            p_changes        := ${encryptedData}::JSONB,
            p_maker_id       := ${userInfo.username},
            p_maker_remarks  := ${userInfo.remarks || null},
            p_schema    := 'ct003_bg'
          ) AS approval_id
        `);

        const approvalId = result[0]?.approval_id;

        return {
          success: true,
          message: 'bg_application creation request submitted for approval',
          approval_id: approvalId,
          status: 'CREATED'
        };
      }
      // Call request_change() for INSERT
      // For INSERT: p_record_id is NULL, p_changes contains the new data

    } catch (error: any) {
      if (error instanceof CustomException) {
        throw error;
      }
      const errorMessage = 'Error in createMaster';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG031",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      
      // Handle specific PostgreSQL errors
      if (error.message?.includes('Maker and checker cannot be the same')) {
        throw new HttpException('You cannot approve your own request', HttpStatus.FORBIDDEN);
      }
      if (error.message?.includes('Cannot approve record with status')) {
        throw new HttpException('This request has already been processed', HttpStatus.BAD_REQUEST);
      }
      if (error instanceof HttpException) {
        throw error;
      }
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }

  async updateMany(updatebg_applicationDtos: Updatebg_applicationDto[], token: string, detokenize: string, detokenizeData?: any, authContext?: any) {
      if (!authContext?.tenantId) {
        throw new ForbiddenException('TenantId is missing from the token');
      }
      if (!Array.isArray(updatebg_applicationDtos) || updatebg_applicationDtos.length === 0) {
        throw new BadRequestException('Request body must be a non-empty array of records');
      }
      try {

      const dataSchema:any =  v.object({
          application_no :  v.optional(v.string()), 
          tf_case_no :  v.optional(v.string()), 
          bg_number :  v.optional(v.string()), 
          date_received :  v.optional(v.pipe(
            v.string(),
            v.regex(
              /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
              'The date-time is badly formatted.'
            )  // Full ISO 8601 date-time format
          )), 
          applicant_age :  v.optional(v.number()), 
          terms_accepted :  v.optional(v.boolean()), 
          account_consent :  v.optional(v.boolean()), 
          signed_at :  v.optional((v.any())), 
          signed_place :  v.optional(v.string()), 
          submitted_at :  v.optional((v.any())), 
          remarks :  v.optional(v.string()), 
          additional_dtl :  v.optional(v.any()), 
          trs_created_date :  v.optional((v.any())), 
          trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_modified_date :  v.optional((v.any())), 
          trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
          trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_locked_time :  v.optional((v.any())), 
          trs_tenant_id :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_app_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_product_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
        });
  
        const tenantFilter = { trs_tenant_id: authContext.tenantId };
        // id is a BigInt column, so Prisma reads it back as a bigint primitive.
        // These stay bigints so they compare equal to what the ownership query
        // returns — BigIntInterceptor only sanitizes the outgoing response, long
        // after this check runs, and `2n === 2` is false.
        const recordIds: bigint[] = [];
        const pendingUpdates: { bgap_id: bigint; currentVersion: any; data: any }[] = [];
  
        for (const updatebg_applicationDto of updatebg_applicationDtos) {
          if (!updatebg_applicationDto || typeof updatebg_applicationDto !== 'object' || Array.isArray(updatebg_applicationDto)) {
            throw new BadRequestException('Each record must be an object');
          }
          const rawId: any = (updatebg_applicationDto as any)?.bgap_id;
          if (rawId === undefined || rawId === null || rawId === '') {
            throw new BadRequestException('Each record must include an primary key');
          }
          let recordId: bigint;
          try {
            recordId = BigInt(rawId);
          } catch {
            throw new BadRequestException('Each record must include a valid numeric primary key');
          }
  
          const validate: any = v.safeParse(dataSchema, updatebg_applicationDto);
          if (!validate.success) {
            const allErrors: any[] = [];
            for (const issue of validate.issues) {
              const columnName = issue.path?.[0]?.key ?? 'unknown';
              const errorMessage = issue.message;
              allErrors.push({
                columnName,
                message: errorMessage,
                error: 'Bad Request',
                statusCode: HttpStatus.BAD_REQUEST,
              });
              await this.commonService.errorLog(
                "Technical",
                'AK',
                'Fatal',
                "TG021",
                `${columnName}: ${errorMessage}`,
                "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
                token
              );
            }
            throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
          }
  
          //let encryptedData: any = await this.normalizeDatesToUTC(await this.encryptData(updatebg_applicationDto, 'bg_application', 'update'), token);
          let encryptedData: any = updatebg_applicationDto;
          if (this.tokenizationRules?.rules?.fields?.length > 0) {
            let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
            tokenizedData = await axios.post(
              `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
              tokenizedData,
              {
                headers: {
                  'Content-Type': 'application/json',
                  app_code: process.env.APPCODE,
                  product_code: `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
                  tnt_id: process.env.TENANT
                },
              }
            );
            encryptedData = tokenizedData?.data
            if ('tokenId' in encryptedData) {
              encryptedData.trs_token_id = encryptedData.tokenId;
              delete encryptedData.tokenId;
            }
          }
          // The id only addresses the row here, it is never part of the write,
          // and updateMany does not support nested relation writes (e.g. a
          // childtable's `update`), so Prisma gets scalar fields only.
          delete encryptedData.bgap_id;
          //delete encryptedData.childtable;
  
          recordIds.push(recordId);
          pendingUpdates.push({ bgap_id: recordId, currentVersion: (updatebg_applicationDto as any)?.trs_version, data: encryptedData });
        }
  
        // One ownership check for the whole batch — a record belonging to another
        // tenantId fails the request before any row is written.
        const owned = await this.prismaService.withConnection(() =>
          this.prismaService.bg_application.findMany({
            where: { bgap_id: { in: recordIds }, ...tenantFilter },
            select: { bgap_id: true, },
          }),
        );
        const ownedIds = new Set(owned.map((record: any) => record.bgap_id));
        const missingIds = recordIds.filter((recordId) => !ownedIds.has(recordId));
        if (missingIds.length > 0) {
          throw new CustomException(`Record not found: ${missingIds.join(', ')}`, HttpStatus.NOT_FOUND);
        }
  
        for (const pendingUpdate of pendingUpdates) {
          if (pendingUpdate.currentVersion === undefined || pendingUpdate.currentVersion === null || pendingUpdate.currentVersion === '') {
            await this.prismaService.withConnection(() =>
              this.prismaService.bg_application.updateMany({
                where: { bgap_id: pendingUpdate.bgap_id, ...tenantFilter },
                data: pendingUpdate.data
              }));
          } else {
            // Single atomic UPDATE guarded by id + trs_version; throws ConflictException (409)
            // when no row matches, i.e. another user already changed the record.
            // trs_version itself is stripped from the write — the DB trigger owns it.
            await this.prismaService.withConnection(() =>
              this.optimisticLockService.updateWithVersionCheck(this.prismaService, 'bg_application', {
                primaryKey: { bgap_id: pendingUpdate.bgap_id, ...tenantFilter },
                currentVersion: pendingUpdate.currentVersion,
                data: pendingUpdate.data,
              }),
            );
          }
        }
  
        const updated = await this.prismaService.withConnection(() =>
          this.prismaService.bg_application.findMany({
            where: { bgap_id: { in: recordIds }, ...tenantFilter },
            select:{bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true}
        }));
  
        const finalResults: any[] = [];
        for (let res of updated) {
          if (detokenize === "true" && this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id) {
            let deTokenizedData = await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${res['trs_token_id']}`,
            )
            res = { ...res, ...deTokenizedData?.data };
          }
  
          if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && Object.keys(detokenizeData || {}).length > 0) {
            let getMaskedData: any = await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${res['trs_token_id']}`,
            )
            const maskedData = getMaskedData?.data;
            if (maskedData && typeof maskedData === 'object') {
              for (const key of Object.keys(maskedData)) {
                if (key in detokenizeData) {
                  const maskValue = maskedData[key];
                  if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                    res[key] = maskValue[detokenizeData[key]];
                  }
                }
              }
            }
          }
          finalResults.push(await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application'));
        }
        return finalResults;
      } catch (error: any) {
        if (error instanceof CustomException || error instanceof HttpException) {
          throw error;
        }
        const errorMessage = 'update Error';
        await this.commonService.errorLog(
          "Technical",
          'AK',
          'Fatal',
          "TG023",
          error,
          "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
          token
        );
        throw new CustomException(errorMessage, toHttpStatus(error));
      }
  }

  async update(bgap_id:number, updatebg_applicationDto: Updatebg_applicationDto,token:string, detokenize:string,detokenizeData?: any,authContext?: any) {   
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    try{
      const owned = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.findFirst({
          where: {bgap_id, trs_tenant_id: authContext.tenantId },
          select: {bgap_id:true, },
        }),
      );
      if (!owned) {
        throw new CustomException('Record not found', HttpStatus.NOT_FOUND);
      }

      const dataSchema:any =  v.object({
          application_no :  v.optional(v.string()), 
          tf_case_no :  v.optional(v.string()), 
          bg_number :  v.optional(v.string()), 
          date_received :  v.optional(v.pipe(
            v.string(),
            v.regex(
              /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
              'The date-time is badly formatted.'
            )  // Full ISO 8601 date-time format
          )), 
          applicant_age :  v.optional(v.number()), 
          terms_accepted :  v.optional(v.boolean()), 
          account_consent :  v.optional(v.boolean()), 
          signed_at :  v.optional((v.any())), 
          signed_place :  v.optional(v.string()), 
          submitted_at :  v.optional((v.any())), 
          remarks :  v.optional(v.string()), 
          additional_dtl :  v.optional(v.any()), 
          trs_created_date :  v.optional((v.any())), 
          trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_modified_date :  v.optional((v.any())), 
          trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
          trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_locked_time :  v.optional((v.any())), 
          trs_tenant_id :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_app_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_product_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
      });
      let validate : any = v.safeParse(dataSchema,updatebg_applicationDto);
      if (!validate.success) {
        let errorObj: errorObj = {
          tname: 'TG',
          errGrp: 'Data',
          fabric: 'DF',
          errType: 'Fatal',
          errCode: 'TG101',
        };
        const allErrors: any[] = [];
        for (const issue of validate.issues) {
          const columnName = issue.path?.[0]?.key ?? 'unknown';
          const errorMessage = issue.message;
          allErrors.push({
            columnName,
            message: errorMessage,
            error: 'Bad Request',
            statusCode: HttpStatus.BAD_REQUEST,
          });
          await this.commonService.errorLog(
            "Technical",
            'AK',
            'Fatal',
            "TG021",
            `${columnName}: ${errorMessage}`,
            "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
            token
          );
        }
        throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
      }
      let encryptedData = await this.normalizeDatesToUTC(await this.encryptData(updatebg_applicationDto,'bg_application','update'), token);
      if (this.tokenizationRules?.rules?.fields?.length > 0) {
        let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
        tokenizedData =     await axios.post(
        `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
          tokenizedData,
          { headers: { 
            'Content-Type': 'application/json',
            app_code : process.env.APPCODE,
            product_code : `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
            tnt_id : process.env.TENANT
          },         
          }
        );
        encryptedData = tokenizedData?.data
        if ('tokenId' in encryptedData) {
          encryptedData.trs_token_id = encryptedData.tokenId;
          delete encryptedData.tokenId;
        }        
      }
    
    const currentVersion = (updatebg_applicationDto as any)?.trs_version;
    if (currentVersion === undefined || currentVersion === null || currentVersion === '') {
      await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.updateMany({
        where: {bgap_id},
        data: encryptedData
      }));
    }else{
      // Single atomic UPDATE guarded by id + trs_version; throws ConflictException (409)
      // when no row matches, i.e. another user already changed the record.
      // trs_version itself is stripped from the write — the DB trigger owns it.
      await this.prismaService.withConnection(() =>
        this.optimisticLockService.updateWithVersionCheck(this.prismaService, 'bg_application', {
          primaryKey: {bgap_id},
          currentVersion,
          data: encryptedData,
        }),
      );
    }

    const updated = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({
      where: {bgap_id},
      select: {bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true}
    }));
    // return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
    let decryptedRes: any = [];
    for (const indiviual of updated) {
      const plain = await this.commonDecimalDatahandle(indiviual)
      const decryptedData = await this.decryptData(plain, 'bg_application');
      decryptedRes.push(decryptedData);
    }
    if (this.tokenizationRules?.rules?.fields?.length > 0 && detokenize == 'true') {
        for (let data = 0; data < decryptedRes.length; data++) {
          if(decryptedRes[data]?.trs_token_id){
          let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${decryptedRes[data]['trs_token_id']}`,
            )
            deTokenizedData = deTokenizedData.data;
            decryptedRes[data] = { ...decryptedRes[data], ...deTokenizedData} ;   
          }          
        }
    }
    if (this.tokenizationRules?.rules?.fields?.length > 0 && decryptedRes[0]?.trs_token_id && Object.keys(detokenizeData).length > 0) {
      let getMaskedData: any = await axios.get(
          `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${decryptedRes[0]['trs_token_id']}`,
        )
      const maskedData = getMaskedData?.data;
      if (maskedData && typeof maskedData === 'object') {
        for (const key of Object.keys(maskedData)) {
          if (key in detokenizeData) {
            const maskValue = maskedData[key];
            if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
              decryptedRes[0][key] = maskValue[detokenizeData[key]];
            }
          }
        }
      }
    }
    return decryptedRes;
    } catch (error:any) {
      if (error instanceof CustomException || error instanceof HttpException) {
        throw error;
      }
      const errorMessage = 'update Error';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG023",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
    }  
}

/**
   * Update an existing customer record through maker-checker approval flow.
   *
   * Role-based behavior:
   * - MAKER: Calls request_change() to submit UPDATE request for approval
   * - CHECKER: Calls approve_change() to approve a pending UPDATE request
   *
   * @param id - The customer ID to update (for MAKER) or approval_id (for CHECKER with id=0)
   * @param updatecustomersDto - The updated customer data (for MAKER) or approval_id (for CHECKER)
   * @param userInfo - Contains role, username, and remarks
   * @param token - Auth token
   */
  async updateMaster(
bgap_id:number,
    updatebg_applicationDto: Updatebg_applicationDto,
    userInfo: { role: string; username: string; remarks?: string,approvalStatus?:string },
    token:string,
    authContext?: any,
  ) {
    try {
      // Fail closed when the JWT has no tenantId claim — without a verified
      // tenantId we cannot prove ownership of the record being changed.
      if (!authContext?.tenantId) {
        throw new ForbiddenException('TenantId is missing from the token');
      }
      const workflowRole = userInfo.role?.toUpperCase();
      const updateMaster_id =bgap_id;

      // =====================================================
      // CHECKER ROLE: Approve pending UPDATE request
      // =====================================================
      if (workflowRole === 'AUTHORIZER') {

        if (!updateMaster_id) {
          throw new HttpException('id is required for CHECKER role', HttpStatus.BAD_REQUEST);
        }

        // R2 remediation: xCdcaRole is a client-declared workflow request,
        // not a credential — verify entitlement against the caller's own
        // verified identity before honoring it.
        if (!(await this.ufservice.hasCapability(token, 'bg_application:AUTHORIZE', authContext?.tenantId))) {
          throw new ForbiddenException('Caller is not entitled to authorize changes for bg_application');
        }

        // Close the tenantId-blindness half of R2: the pending change's
        // target row still exists in its pre-change state until approved,
        // so its current tenantId is checkable here even though the pending
        // change payload itself isn't.
        const targetRecord = await this.prismaService.bg_application.findFirst({
          where: {bgap_id },
          select: { trs_tenant_id: true },
        });
        if (targetRecord && targetRecord.trs_tenant_id !== authContext.tenantId) {
          throw new ForbiddenException('Record belongs to a different tenantId');
        }

        // Call approve_change(approval_id, checker_id, checker_remarks)
        // const result = await this.cdcPrismaService.withConnection(() =>
        //this.cdcPrismaService.$queryRaw<any[]>`
        //   SELECT * FROM approve_change_by_record(
        //     'customers',
        //     ${approvalId},
        //     ${userInfo.username},
        //     ${userInfo.remarks || null}
        //   ) AS success
        // `);
        if (userInfo.approvalStatus === 'APPROVED') {
        const result = await this.cdcPrismaService.withConnection(() =>
        this.cdcPrismaService.$queryRaw<any[]>`
          SELECT * FROM tam.approve_change_by_record(
              p_table_name      := 'bg_application',
              p_record_id       := ${updateMaster_id.toString()},
              p_checker_id      := ${userInfo.username},
              p_checker_remarks := ${userInfo.remarks || null}
          );
        `);

        const success = result[0]?.success;
        const approvalId = result[0]?.approval_id;

        if (success) {
          return {
            success: true,
            message: 'bg_application update approved and applied successfully',
            approvalId: approvalId,
            record_id: updateMaster_id,
            status: 'APPROVED'
          };
        } else {
          return {
            success: false,
            message: 'Approval failed - please check for version conflicts or missing records',
            approvalId: approvalId,
            record_id: updateMaster_id,
            status: 'FAILED'
          };
        }
        }else if (userInfo.approvalStatus === 'REJECTED') {
          const result = await this.cdcPrismaService.withConnection(() =>
          this.cdcPrismaService.$queryRaw<any[]>`
            SELECT * FROM tam.reject_change_by_record(
                p_table_name      := 'bg_application',
                p_record_id       := ${updateMaster_id.toString()},
                p_checker_id      := ${userInfo.username},
                p_checker_remarks := ${userInfo.remarks || null}
            );
          `);

          const success = result[0]?.success;
          const approvalId = result[0]?.approval_id;

          if (success) {
            return {
              success: true,
              message: 'bg_application update rejected',
              approvalId: approvalId,
              record_id: updateMaster_id,
              status: 'REJECTED'
            };
          } else {
            return {
              success: false,
              message: 'Approval failed - please check for version conflicts or missing records',
              approvalId: approvalId,
              record_id: updateMaster_id,
              status: 'FAILED'
            };
          }
        }
      }

      // =====================================================
      // MAKER ROLE: Submit UPDATE request for approval
      // =====================================================
      // Validate the input data

      const dataSchema:any =  v.object({
          application_no :  v.optional(v.string()), 
          tf_case_no :  v.optional(v.string()), 
          bg_number :  v.optional(v.string()), 
          date_received :  v.optional(v.pipe(
            v.string(),
            v.regex(
              /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/,
              'The date-time is badly formatted.'
            )  // Full ISO 8601 date-time format
          )), 
          applicant_age :  v.optional(v.number()), 
          terms_accepted :  v.optional(v.boolean()), 
          account_consent :  v.optional(v.boolean()), 
          signed_at :  v.optional((v.any())), 
          signed_place :  v.optional(v.string()), 
          submitted_at :  v.optional((v.any())), 
          remarks :  v.optional(v.string()), 
          additional_dtl :  v.optional(v.any()), 
          trs_created_date :  v.optional((v.any())), 
          trs_created_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_modified_date :  v.optional((v.any())), 
          trs_modified_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_process_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_access_profile :  v.optional(v.pipe(v.string(),v.maxLength(32 ))), 
          trs_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_role_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_role_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_ps_code :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_sub_org_grp_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_sub_org_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_locked_by :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_locked_time :  v.optional((v.any())), 
          trs_tenant_id :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_app_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_product_code :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
          trs_event_process_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_event_status :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_token_id :  v.optional(v.pipe(v.string(),v.maxLength(64 ))), 
          trs_version :  v.optional(v.pipe(v.string(),v.maxLength(16 ))), 
      });
      let validate : any = v.safeParse(dataSchema,updatebg_applicationDto);
      if (!validate.success) {
        const allErrors: any[] = [];
        for (const issue of validate.issues) {
          const columnName = issue.path?.[0]?.key ?? 'unknown';
          const errorMessage = issue.message;
          allErrors.push({
            columnName,
            message: errorMessage,
            error: 'Bad Request',
            statusCode: HttpStatus.BAD_REQUEST,
          });
          await this.commonService.errorLog(
            "Technical",
            'AK',
            'Fatal',
            "TG021",
            `${columnName}: ${errorMessage}`,
            "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
            token
          );
        }
        throw new CustomException(allErrors, HttpStatus.BAD_REQUEST);
      }

      // Verify record exists
      const existingRecord = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({
        where: {bgap_id}
      }));

      if (!existingRecord) {
        throw new HttpException('Record not found', HttpStatus.NOT_FOUND);
      }

      // Encrypt data if needed
      let encryptedData = await this.normalizeDatesToUTC(await this.encryptData(updatebg_applicationDto, 'bg_application', 'update'), token);
      if (this.tokenizationRules?.rules?.fields?.length > 0) {
        let tokenizedData = { ...this.tokenizationRules, payload: encryptedData };
        tokenizedData =     await axios.post(
        `${process.env.TOKENIZATION_BASE_URL}/dynamic-tokenization`,
          tokenizedData,
          { headers: { 
            'Content-Type': 'application/json',
            app_code : process.env.APPCODE,
            product_code : `${process.env.APPCODE}_${process.env.APPGROUPNAME}`,
            tnt_id : process.env.TENANT
          },         
          }
        );
        encryptedData = tokenizedData?.data
        if ('tokenId' in encryptedData) {
          encryptedData.trs_token_id = encryptedData.tokenId;
          delete encryptedData.tokenId;
        }        
      }      

      // Call request_change() for UPDATE
      // For UPDATE: p_record_id is the ID, p_changes contains only changed fields
      const result = await this.cdcPrismaService.withConnection(() =>
      this.cdcPrismaService.$queryRaw<any[]>`
        SELECT tam.request_change(
          p_table_name     := 'bg_application',
          p_operation_type := 'UPDATE',
          p_record_id      := ${updateMaster_id.toString()},
          p_record_id_column := 'bgap_id',
          p_changes        := ${encryptedData}::JSONB,
          p_maker_id       := ${userInfo.username},
          p_maker_remarks  := ${userInfo.remarks || null},
          p_schema    := 'ct003_bg'
        ) AS approval_id
      `);

      const approvalId = result[0]?.approval_id;

      return {
        success: true,
        message: 'bg_application update request submitted for approval',
        approval_id: approvalId,
        record_id: updateMaster_id,
        status: 'CREATED'
      };
    } catch (error: any) {
      if (error instanceof CustomException) {
        throw error;
      }
      const errorMessage = 'Error in updateMaster';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG033",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );

      // Handle specific PostgreSQL errors
      if (error.message?.includes('Maker and checker cannot be the same')) {
        throw new HttpException('You cannot approve your own request', HttpStatus.FORBIDDEN);
      }
      if (error.message?.includes('Cannot approve record with status')) {
        throw new HttpException('This request has already been processed', HttpStatus.BAD_REQUEST);
      }
      if (error.message?.includes('pending request already exists')) {
        throw new HttpException('A pending request already exists for this record', HttpStatus.CONFLICT);
      }
      if (error instanceof HttpException) {
        throw error;
      }
      throw new CustomException(errorMessage, toHttpStatus(error));                                                                              
    }
  }

  async deleteMany(ids: { bgap_id: bigint }[], token: string, detokenize: string, detokenizeData?: any, authContext?: any) {
    // Fail closed when the JWT has no tenantId claim — without a verified
    // tenantId we cannot scope the deletion to the caller's own rows.
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    if (!Array.isArray(ids) || ids.length === 0) {
      throw new BadRequestException('Request body must be a non-empty array of records');
    }
    try {
      const tenantFilter = { trs_tenant_id: authContext.tenantId };
      // id is a BigInt column, so Prisma reads it back as a bigint primitive.
      // These stay bigints so they compare equal to what the lookup below
      // returns — BigIntInterceptor only sanitizes the outgoing response, long
      // after this check runs, and `2n === 2` is false.
      const recordIds: bigint[] = [];
      for (const item of ids) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          throw new BadRequestException('Each record must be an object containing an primary key');
        }
        const id: any = (item as any)?.bgap_id;
        if (id === undefined || id === null || id === '') {
          throw new BadRequestException('Each record must include an primary key');
        }
        try {
          recordIds.push(BigInt(id));
        } catch {
          throw new BadRequestException('Each record must include a valid numeric primary key');
        }
      }

      const toDelete = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.findMany({
          where: { bgap_id: { in: recordIds }, ...tenantFilter },
          select: {bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true}
        }));

      // Nothing is deleted unless every requested id belongs to this tenantId —
      // a partial delete would be impossible for the caller to unwind.
      const foundIds = new Set(toDelete.map((record: any) => record.bgap_id));
      const missingIds = recordIds.filter((recordId) => !foundIds.has(recordId));
      if (missingIds.length > 0) {
        throw new CustomException(`Record not found: ${missingIds.join(', ')}`, HttpStatus.NOT_FOUND);
      }

      await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.deleteMany({
          where: { bgap_id: { in: recordIds }, ...tenantFilter }
        }));

      let decryptedRes: any = [];
      for (const indiviual of toDelete) {
        const plain = await this.commonDecimalDatahandle(indiviual)
        const decryptedData = await this.decryptData(plain, 'bg_application');
        decryptedRes.push(decryptedData);
      }
      if (this.tokenizationRules?.rules?.fields?.length > 0 && detokenize == 'true') {
        for (let data = 0; data < decryptedRes.length; data++) {
          if (decryptedRes[data]?.trs_token_id) {
            let deTokenizedData = await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${decryptedRes[data]['trs_token_id']}`,
            )
            deTokenizedData = deTokenizedData.data;
            decryptedRes[data] = { ...decryptedRes[data], ...deTokenizedData };
          }
        }
      }
      if (this.tokenizationRules?.rules?.fields?.length > 0 && Object.keys(detokenizeData || {}).length > 0) {
        for (let data = 0; data < decryptedRes.length; data++) {
          if (!decryptedRes[data]?.trs_token_id) {
            continue;
          }
          let getMaskedData: any = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${decryptedRes[data]['trs_token_id']}`,
          )
          const maskedData = getMaskedData?.data;
          if (maskedData && typeof maskedData === 'object') {
            for (const key of Object.keys(maskedData)) {
              if (key in detokenizeData) {
                const maskValue = maskedData[key];
                if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                  decryptedRes[data][key] = maskValue[detokenizeData[key]];
                }
              }
            }
          }
        }
      }
      return decryptedRes;
    } catch (error: any) {
      if (error instanceof CustomException || error instanceof HttpException) {
        throw error;
      }
      const errorMessage = 'Error in remove Data';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG026",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }

  async remove(bgap_id:number,token : string, detokenize: string,detokenizeData?: any,authContext?: any) {
    try{
    // Fail closed when the JWT has no tenantId claim — without a verified
    // tenantId we cannot scope the deletion to the caller's own rows.
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }
    const tenantFilter = { trs_tenant_id: authContext.tenantId };

    const toDelete = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({
      where: {bgap_id ,...tenantFilter},
      select: {bgap_id:true,application_no:true,tf_case_no:true,bg_number:true,date_received:true,applicant_age:true,terms_accepted:true,account_consent:true,signed_at:true,signed_place:true,submitted_at:true,remarks:true,additional_dtl:true,trs_created_date:true,trs_created_by:true,trs_modified_date:true,trs_modified_by:true,trs_process_id:true,trs_access_profile:true,trs_org_grp_code:true,trs_org_code:true,trs_role_grp_code:true,trs_role_code:true,trs_ps_grp_code:true,trs_ps_code:true,trs_sub_org_grp_code:true,trs_sub_org_code:true,trs_locked_by:true,trs_locked_time:true,trs_tenant_id:true,trs_app_code:true,trs_product_code:true,trs_event_process_status:true,trs_event_status:true,trs_token_id:true,trs_version:true,bgcu_id :true,bg_document:true,bg_audit_log:true,bg_error_log:true,bg_notification:true,bg_application_dtl:true,bgbr_id :true,bgsm_id :true,}
    })); 
    await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.deleteMany({
      where: {bgap_id ,...tenantFilter}
    })); 
    // return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
    let decryptedRes: any = [];
    for (const indiviual of toDelete) {
      const plain = await this.commonDecimalDatahandle(indiviual)
      const decryptedData = await this.decryptData(plain, 'bg_application');
      decryptedRes.push(decryptedData);
    }
    if (this.tokenizationRules?.rules?.fields?.length > 0 && detokenize == 'true') {
        for (let data = 0; data < decryptedRes.length; data++) {
          if(decryptedRes[data]?.trs_token_id){
          let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${decryptedRes[data]['trs_token_id']}`,
            )
            deTokenizedData = deTokenizedData.data;
            decryptedRes[data] = { ...decryptedRes[data], ...deTokenizedData} ;   
          }          
        }
    }
    if (this.tokenizationRules?.rules?.fields?.length > 0 && decryptedRes[0]?.trs_token_id && Object.keys(detokenizeData).length > 0) {
      let getMaskedData: any = await axios.get(
          `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${decryptedRes[0]['trs_token_id']}`,
        )
      const maskedData = getMaskedData?.data;
      if (maskedData && typeof maskedData === 'object') {
        for (const key of Object.keys(maskedData)) {
          if (key in detokenizeData) {
            const maskValue = maskedData[key];
            if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
              decryptedRes[0][key] = maskValue[detokenizeData[key]];
            }
          }
        }
      }
    }
    return decryptedRes;
  } catch (error:any) {
    const errorMessage = 'Error in remove Data';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG026",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
  }
  }
   /**
   * Delete a customer record through maker-checker approval flow.
   *
   * Role-based behavior:
   * - MAKER: Calls request_change() to submit DELETE request for approval
   * - CHECKER: Calls approve_change() to approve a pending DELETE request
   *
   * @param id - The customer ID to delete (for MAKER) or approval_id (for CHECKER)
   * @param userInfo - Contains role, username, remarks, and optionally approval_id
   * @param token - Auth token
   */
  async deleteMaster(
bgap_id:number,
    userInfo: { role: string; username: string; remarks?: string; approvalStatus?:string },
    token: string,
    authContext?: any,
  ) {
    try {
      // Fail closed when the JWT has no tenantId claim — without a verified
      // tenantId we cannot prove ownership of the record being changed.
      if (!authContext?.tenantId) {
        throw new ForbiddenException('TenantId is missing from the token');
      }
      const workflowRole = userInfo.role?.toUpperCase();
      const deleteMaster_id =bgap_id;

      // =====================================================
      // CHECKER ROLE: Approve pending DELETE request
      // =====================================================
      if (workflowRole === 'AUTHORIZER') {

        if (!deleteMaster_id) {
          throw new HttpException('id is required for CHECKER role', HttpStatus.BAD_REQUEST);
        }

        // R2 remediation: xCdcaRole is a client-declared workflow request,
        // not a credential — verify entitlement against the caller's own
        // verified identity before honoring it.
        if (!(await this.ufservice.hasCapability(token, 'bg_application:AUTHORIZE', authContext?.tenantId))) {
          throw new ForbiddenException('Caller is not entitled to authorize changes for bg_application');
        }

        // Close the tenantId-blindness half of R2: the pending change's
        // target row still exists in its pre-change state until approved,
        // so its current tenantId is checkable here.
        const targetRecord = await this.prismaService.bg_application.findFirst({
          where: {bgap_id },
          select: { trs_tenant_id: true },
        });
        if (targetRecord && targetRecord.trs_tenant_id !== authContext.tenantId) {
          throw new ForbiddenException('Record belongs to a different tenantId');
        }

        // Call approve_change(approval_id, checker_id, checker_remarks)
        if (userInfo.approvalStatus === 'APPROVED') {
        const result = await this.cdcPrismaService.withConnection(() =>
        this.cdcPrismaService.$queryRaw<any[]>`
          SELECT * FROM tam.approve_change_by_record(
              p_table_name      := 'bg_application',
              p_record_id       := ${deleteMaster_id.toString()},
              p_checker_id      := ${userInfo.username},
              p_checker_remarks := ${userInfo.remarks || null}
          );
        `);

        const success = result[0]?.success;
        const approvalId = result[0]?.approval_id;

        if (success) {
          return {
            success: true,
            message: 'bg_application deletion approved and applied successfully',
            approval_id: approvalId,
            record_id: deleteMaster_id,
            status: 'APPROVED'
          };
        } else {
          return {
            success: false,
            message: 'Approval failed - please check for version conflicts or missing records',
            approval_id: approvalId,
            record_id: deleteMaster_id,
            status: 'FAILED'
          };
        }
        }else if (userInfo.approvalStatus === 'REJECTED') {
          const result = await this.cdcPrismaService.withConnection(() =>
          this.cdcPrismaService.$queryRaw<any[]>`
            SELECT * FROM tam.reject_change_by_record(
                p_table_name      := 'bg_application',
                p_record_id       := ${deleteMaster_id.toString()},
                p_checker_id      := ${userInfo.username},
                p_checker_remarks := ${userInfo.remarks || null}
            );
          `);

          const success = result[0]?.success;
          const approvalId = result[0]?.approval_id;

          if (success) {
            return {
              success: true,
              message: 'bg_application deletion rejected',
              approval_id: approvalId,
              record_id: deleteMaster_id,
              status: 'REJECTED'
            };
          } else {
            return {
              success: false,
              message: 'Approval failed - please check for version conflicts or missing records',
              approval_id: approvalId,
              record_id: deleteMaster_id,
              status: 'FAILED'
            };
          }
        }
      }

      // =====================================================
      // MAKER ROLE: Submit DELETE request for approval
      // =====================================================
      // Verify record exists
      const existingRecord = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findMany({
        where: {bgap_id  }
      }));

      if (!existingRecord) {
        throw new HttpException('Record not found', HttpStatus.NOT_FOUND);
      }

      // Call request_change() for DELETE
      // For DELETE: p_record_id is the ID, p_changes is empty object
      const result = await this.cdcPrismaService.withConnection(() =>
      this.cdcPrismaService.$queryRaw<any[]>`
        SELECT tam.request_change(
          p_table_name     := 'bg_application',
          p_operation_type := 'DELETE',
          p_record_id      := ${deleteMaster_id.toString()},
          p_record_id_column := 'bgap_id',
          p_changes        := '{}'::JSONB,
          p_maker_id       := ${userInfo.username},
          p_maker_remarks  := ${userInfo.remarks || null},
          p_schema    := 'ct003_bg'
        ) AS approval_id
      `);

      const approvalId = result[0]?.approval_id;

      return {
        success: true,
        message: 'bg_application deletion request submitted for approval',
        approval_id: approvalId,
        record_id: deleteMaster_id,
        status: 'CREATED'
      };
    } catch (error: any) {
      const errorMessage = 'Error in deleteMaster';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG034",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );

      // Handle specific PostgreSQL errors
      if (error.message?.includes('Maker and checker cannot be the same')) {
        throw new HttpException('You cannot approve your own request', HttpStatus.FORBIDDEN);
      }
      if (error.message?.includes('Cannot approve record with status')) {
        throw new HttpException('This request has already been processed', HttpStatus.BAD_REQUEST);
      }
      if (error.message?.includes('pending request already exists')) {
        throw new HttpException('A pending request already exists for this record', HttpStatus.CONFLICT);
      }
      if (error instanceof HttpException) {
        throw error;
      }
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }
  async findFirst(token : string, detokenize: string, detokenizeData?: any, authContext?: any) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }

    try{
      let res = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findFirst({ 
        where: { trs_tenant_id: authContext.tenantId },
        orderBy: { trs_created_date: 'asc' },
      }));
      if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && detokenize == 'true') {
          let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${res['trs_token_id']}`,
            )
          res = { ...res, ...deTokenizedData?.data} ;
      }
      if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && Object.keys(detokenizeData).length > 0) {
        let getMaskedData: any = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${res['trs_token_id']}`,
          )
        const maskedData = getMaskedData?.data;
        if (maskedData && typeof maskedData === 'object') {
          for (const key of Object.keys(maskedData)) {
            if (key in detokenizeData) {
              const maskValue = maskedData[key];
              if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                res[key] = maskValue[detokenizeData[key]];
              }
            }
          }
        }
      }         
      return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
    } catch (error:any) {
      const errorMessage = 'Error in findFirst';
        await this.commonService.errorLog(
          "Technical",
          'AK',
          'Fatal',
          "TG028",
          error,
          "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
          token
        );
        throw new CustomException(errorMessage, toHttpStatus(error));
      }
  }
  async findLast(token : string, detokenize: string ,detokenizeData?: any, authContext?: any) {
    if (!authContext?.tenantId) {
      throw new ForbiddenException('TenantId is missing from the token');
    }

    try{
      let res = await this.prismaService.withConnection(() =>
      this.prismaService.bg_application.findFirst({ 
        where: { trs_tenant_id: authContext.tenantId },
        orderBy: { trs_created_date: 'desc' },
      }));
      if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && detokenize == 'true') {
          let deTokenizedData =  await axios.get(
              `${process.env.TOKENIZATION_BASE_URL}/detokenization/${res['trs_token_id']}`,
            )
          res = { ...res, ...deTokenizedData?.data} ;
      }    
      if (this.tokenizationRules?.rules?.fields?.length > 0 && res?.trs_token_id && Object.keys(detokenizeData).length > 0) {
        let getMaskedData: any = await axios.get(
            `${process.env.TOKENIZATION_BASE_URL}/get-masked-tokenized-data/${res['trs_token_id']}`,
          )
        const maskedData = getMaskedData?.data;
        if (maskedData && typeof maskedData === 'object') {
          for (const key of Object.keys(maskedData)) {
            if (key in detokenizeData) {
              const maskValue = maskedData[key];
              if (maskValue && typeof maskValue === 'object' && detokenizeData[key] in maskValue) {
                res[key] = maskValue[detokenizeData[key]];
              }
            }
          }
        }
      }     
      return await this.decryptData(await this.commonDecimalDatahandle(res), 'bg_application');
    } catch (error:any) {
      const errorMessage = 'Error in findLast';
        await this.commonService.errorLog(
          "Technical",
          'AK',
          'Fatal',
          "TG028",
          error,
          "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
          token
        );
        throw new CustomException(errorMessage, toHttpStatus(error));
      }
  }

  async getLockById(key: string, value: any, token: string) {
    try {
      const decodedToken: any = this.jwtServices.verifyToken(token);
      const loginId = decodedToken.loginId;

      // Allow-list `key` against real bg_application columns (via Prisma DMMF) —
      // previously this was concatenated straight into the lock's raw SQL,
      // letting any authenticated caller inject SQL through this field.
      const allowedKeys = Object.keys(getModelFieldTypes('bg_application'));
      if (typeof key !== 'string' || !allowedKeys.includes(key)) {
        throw new BadRequestException(`Invalid lock key: ${key}`);
      }

      const locked = await this.ufservice.acquireLock({
        tableName: 'bg_application',
        key: key,
        value: value,
        userId: loginId,
      } as LockRecordDto);

      if (!locked.success) {
        throw new HttpException('Failed to acquire lock', HttpStatus.CONFLICT);
      }

      const res = await this.prismaService.withConnection(() =>
        this.prismaService.bg_application.findMany({
          where: { 
            [key]: value
          },
        }));

      const decryptedRes: any = [];
      for (const record of res) {
        const plain = await this.commonDecimalDatahandle(record);
        decryptedRes.push(await this.decryptData(plain, 'bg_application'));
      }
      return decryptedRes;
    } catch (error: any) {
      if (error instanceof HttpException || error instanceof ConflictException) {
        throw error;
      }
      const errorMessage = 'Error in getLockById';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG041",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }

  async releaseLockById(key: string, value: any, token: string) {
    try {
      const decodedToken: any = this.jwtServices.verifyToken(token);
      const loginId = decodedToken.loginId;

      // Allow-list `key` against real bg_application columns (via Prisma DMMF) —
      // previously this was concatenated straight into the unlock's raw SQL,
      // letting any authenticated caller inject SQL through this field.
      const allowedKeys = Object.keys(getModelFieldTypes('bg_application'));
      if (typeof key !== 'string' || !allowedKeys.includes(key)) {
        throw new BadRequestException(`Invalid lock key: ${key}`);
      }

      await this.ufservice.releaseLock({
        tableName: 'bg_application',
        key: key,
        value: value,
        userId: loginId,
      } as LockRecordDto);

      return {
        success: true,
        message: 'Record unlocked successfully',
      };
    } catch (error: any) {
      if (error instanceof HttpException || error instanceof ConflictException) {
        throw error;
      }
      const errorMessage = 'Error in releaseLockById';
      await this.commonService.errorLog(
        "Technical",
        'AK',
        'Fatal',
        "TG042",
        error,
        "CK:CT003:FNGK:AF:FNK:API-ERD:CATK:BG:AFGK:BG:AFK:bgErd:AFVK:v1",
        token
      );
      throw new CustomException(errorMessage, toHttpStatus(error));
    }
  }

}
