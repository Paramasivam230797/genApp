import { HttpStatus, Module } from '@nestjs/common';
import { bg_customerModule } from './bg_customer/bg_customer.module';   
import { bg_applicationModule } from './bg_application/bg_application.module';   
import { bg_documentModule } from './bg_document/bg_document.module';   
import { bg_notificationModule } from './bg_notification/bg_notification.module';   
import { bg_audit_logModule } from './bg_audit_log/bg_audit_log.module';   
import { bg_error_logModule } from './bg_error_log/bg_error_log.module';   
import { bg_branchModule } from './bg_branch/bg_branch.module';   
import { bg_status_masterModule } from './bg_status_master/bg_status_master.module';   
import { bg_system_setupModule } from './bg_system_setup/bg_system_setup.module';   
import { bg_lookup_masterModule } from './bg_lookup_master/bg_lookup_master.module';   
import { bg_sequence_controlModule } from './bg_sequence_control/bg_sequence_control.module';   
import { bg_application_dtlModule } from './bg_application_dtl/bg_application_dtl.module';   

import { RuleService } from "src/ruleService";
import { CodeService } from "src/codeService";
import { RedisService } from "src/redisService";


@Module({
  imports: [bg_customerModule,bg_applicationModule,bg_documentModule,bg_notificationModule,bg_audit_logModule,bg_error_logModule,bg_branchModule,bg_status_masterModule,bg_system_setupModule,bg_lookup_masterModule,bg_sequence_controlModule,bg_application_dtlModule],
  controllers:[],
  providers:[RuleService,CodeService,RedisService]
})
export class ErdModule {}
