
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonService } from './common.Service';
import { RuleService } from './ruleService';
import { CodeService } from './codeService';
import { RedisService } from './redisService';
import { JwtService } from '@nestjs/jwt';
import { JwtServices } from "src/jwt.services";
import { UfModule } from './Torus/v1/uf/uf.module';
import { TeModule } from './Torus/v1/te/te.module';
import { ConfigService } from "@nestjs/config";
import { ScheduleModule } from '@nestjs/schedule';
import { ErdModule } from './erd/erd.module';
import { CdcPrismaService } from './erd/cdc_prisma.service';
import { DFattachmentModule } from './dfd/DFattachment/v1/DFattachment.module';    
import { DFactivityCheckListItemModule } from './dfd/DFactivityCheckListItem/v1/DFactivityCheckListItem.module';    
import { DFdecisionLogModule } from './dfd/DFdecisionLog/v1/DFdecisionLog.module';    
import { DFstateCodeComboModule } from './dfd/DFstateCodeCombo/v1/DFstateCodeCombo.module';    
import { DFdashboardListModule } from './dfd/DFdashboardList/v1/DFdashboardList.module';    
import { DFValidationModule } from './dfd/DFValidation/v1/DFValidation.module';    
import { DFcountyCodeComboModule } from './dfd/DFcountyCodeCombo/v1/DFcountyCodeCombo.module';    
import { DFfilesComboModule } from './dfd/DFfilesCombo/v1/DFfilesCombo.module';    
import { DForiginalBalanceComboModule } from './dfd/DForiginalBalanceCombo/v1/DForiginalBalanceCombo.module';    
import { DFvenueNameComboModule } from './dfd/DFvenueNameCombo/v1/DFvenueNameCombo.module';    
import { DFaccountTotalCountModule } from './dfd/DFaccountTotalCount/v1/DFaccountTotalCount.module';    
import { PFPfileUploadModule } from './pfd/PFPfileUpload/v1/PFPfileUpload.module';    
import { PFPdecisionLogModule } from './pfd/PFPdecisionLog/v1/PFPdecisionLog.module';    
import { PFPcustomerInsertCustomerAccountUpdateCaseLogInsertModule } from './pfd/PFPcustomerInsertCustomerAccountUpdateCaseLogInsert/v1/PFPcustomerInsertCustomerAccountUpdateCaseLogInsert.module';    
import { PFPcustomerAccountsUpdateCaseActionInsertCaseLogInsertModule } from './pfd/PFPcustomerAccountsUpdateCaseActionInsertCaseLogInsert/v1/PFPcustomerAccountsUpdateCaseActionInsertCaseLogInsert.module';    
import { PFPdocUploadModule } from './pfd/PFPdocUpload/v1/PFPdocUpload.module';    
import { PFPdocumentsRequiredFlowModule } from './pfd/PFPdocumentsRequiredFlow/v1/PFPdocumentsRequiredFlow.module';    
import { PFPruleEvaluationModule } from './pfd/PFPruleEvaluation/v1/PFPruleEvaluation.module';    
import { PFPactionFlowModule } from './pfd/PFPactionFlow/v1/PFPactionFlow.module';    
import { PFPtestModule } from './pfd/PFPtest/v1/PFPtest.module';    
import { EncryptInterceptor } from './encryptInterceptor';
import { DecryptInterceptor } from './decryptInterceptor';
import { APP_INTERCEPTOR, APP_GUARD } from '@nestjs/core';
import { CacheModule } from '@nestjs/cache-manager';
import { BullModule } from '@nestjs/bullmq';
import { EnvDataModule } from './envData/envData.module';
import { EnvData } from './envData/envData.service';
import { PersistenceService } from './persistence.service';
import { SwaggerGuard } from './swagger.guard';
import { AuthGuard } from './auth.guard';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { getRedisConnectionOptions } from './redis.config';
import { FusionAuthModule } from './Torus/v1/fusionauth/fusionauth.module';

@Module({
  imports: [
    BullModule.forRoot({
      connection: getRedisConnectionOptions(),
    }),
  CacheModule.register({isGlobal:true}),
   ThrottlerModule.forRoot({
    throttlers: [
      { name: 'default', ttl: 10_000, limit: 120 }
    ],
  }),
  ScheduleModule.forRoot(),UfModule, FusionAuthModule, TeModule,EnvDataModule,DFattachmentModule,DFactivityCheckListItemModule,DFdecisionLogModule,DFstateCodeComboModule,DFdashboardListModule,DFValidationModule,DFcountyCodeComboModule,DFfilesComboModule,DForiginalBalanceComboModule,DFvenueNameComboModule,DFaccountTotalCountModule,PFPfileUploadModule,PFPdecisionLogModule,PFPcustomerInsertCustomerAccountUpdateCaseLogInsertModule,PFPcustomerAccountsUpdateCaseActionInsertCaseLogInsertModule,PFPdocUploadModule,PFPdocumentsRequiredFlowModule,PFPruleEvaluationModule,PFPactionFlowModule,PFPtestModule,ErdModule,], 
  controllers: [AppController],
  providers: [AppService,CommonService,RuleService,CodeService,JwtService,JwtServices,RedisService,ConfigService,EnvData,PersistenceService,SwaggerGuard, {
      provide: APP_INTERCEPTOR,
      useClass: EncryptInterceptor,
    },
    { provide: APP_INTERCEPTOR, useClass: DecryptInterceptor },
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard
    },CdcPrismaService],
})
export class AppModule implements NestModule {
  configure() {}
}
