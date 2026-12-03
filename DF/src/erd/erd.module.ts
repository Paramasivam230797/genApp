import { HttpStatus, Module } from '@nestjs/common';
import { mytableModule } from './mytable/mytable.module';   
import { hierarchy_tableModule } from './hierarchy_table/hierarchy_table.module';   

import { RuleService } from "src/ruleService";
import { CodeService } from "src/codeService";
import { RedisService } from "src/redisService";


@Module({
  imports: [mytableModule,hierarchy_tableModule],
  controllers:[],
  providers:[RuleService,CodeService,RedisService]
})
export class ErdModule {}
