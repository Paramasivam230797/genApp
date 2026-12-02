import { HttpStatus, Module } from '@nestjs/common';
import { leap_case_templateModule } from './leap_case_template/leap_case_template.module';   
import { leap_case_template_dtlModule } from './leap_case_template_dtl/leap_case_template_dtl.module';   
import { activity_check_listModule } from './activity_check_list/activity_check_list.module';   
import { activity_check_list_itemModule } from './activity_check_list_item/activity_check_list_item.module';   
import { leap_batchModule } from './leap_batch/leap_batch.module';   
import { leap_batch_dtlModule } from './leap_batch_dtl/leap_batch_dtl.module';   
import { leap_customerModule } from './leap_customer/leap_customer.module';   
import { leap_customer_caseModule } from './leap_customer_case/leap_customer_case.module';   
import { leap_case_actionModule } from './leap_case_action/leap_case_action.module';   
import { leap_case_logModule } from './leap_case_log/leap_case_log.module';   
import { leap_case_rule_logModule } from './leap_case_rule_log/leap_case_rule_log.module';   
import { leap_customer_accountsModule } from './leap_customer_accounts/leap_customer_accounts.module';   

import { RuleService } from "src/ruleService";
import { CodeService } from "src/codeService";
import { RedisService } from "src/redisService";


@Module({
  imports: [leap_case_templateModule,leap_case_template_dtlModule,activity_check_listModule,activity_check_list_itemModule,leap_batchModule,leap_batch_dtlModule,leap_customerModule,leap_customer_caseModule,leap_case_actionModule,leap_case_logModule,leap_case_rule_logModule,leap_customer_accountsModule],
  controllers:[],
  providers:[RuleService,CodeService,RedisService]
})
export class ErdModule {}
