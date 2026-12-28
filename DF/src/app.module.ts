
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
import { DFcomboCurrencySearchModule } from './dfd/DFcomboCurrencySearch/v1/DFcomboCurrencySearch.module';    
import { DFtransactionModule } from './dfd/DFtransaction/v1/DFtransaction.module';    
import { DFbeneficiaryListQueryModule } from './dfd/DFbeneficiaryListQuery/v1/DFbeneficiaryListQuery.module';    
import { DFtransaction_transactionProductModule } from './dfd/DFtransaction_transactionProduct/v1/DFtransaction_transactionProduct.module';    
import { DFtranCodeComboModule } from './dfd/DFtranCodeCombo/v1/DFtranCodeCombo.module';    
import { DFsourceBatchTranModule } from './dfd/DFsourceBatchTran/v1/DFsourceBatchTran.module';    
import { DFchequeScanQueryModule } from './dfd/DFchequeScanQuery/v1/DFchequeScanQuery.module';    
import { DFcurrencyComboModule } from './dfd/DFcurrencyCombo/v1/DFcurrencyCombo.module';    
import { DFcommentListModule } from './dfd/DFcommentList/v1/DFcommentList.module';    
import { DFchequeBindQueryModule } from './dfd/DFchequeBindQuery/v1/DFchequeBindQuery.module';    
import { DFtransactionProductStatusCountModule } from './dfd/DFtransactionProductStatusCount/v1/DFtransactionProductStatusCount.module';    
import { DFjourneyModule } from './dfd/DFjourney/v1/DFjourney.module';    
import { PFPbatchSaveProccessModule } from './pfd/PFPbatchSaveProccess/v1/PFPbatchSaveProccess.module';    
import { PFPchangeStatusTranUpdateLogInsertModule } from './pfd/PFPchangeStatusTranUpdateLogInsert/v1/PFPchangeStatusTranUpdateLogInsert.module';    
import { PFPgetSignatureInfoDetailsModule } from './pfd/PFPgetSignatureInfoDetails/v1/PFPgetSignatureInfoDetails.module';    
import { PFPchangeStatusTranUpdateLogInsertWithContinueProcessModule } from './pfd/PFPchangeStatusTranUpdateLogInsertWithContinueProcess/v1/PFPchangeStatusTranUpdateLogInsertWithContinueProcess.module';    
import { PFPscanValidationProcedureModule } from './pfd/PFPscanValidationProcedure/v1/PFPscanValidationProcedure.module';    
import { PFPprepareBtnStatusChangeModule } from './pfd/PFPprepareBtnStatusChange/v1/PFPprepareBtnStatusChange.module';    
import { PFPholdAllBtnStatusChangeModule } from './pfd/PFPholdAllBtnStatusChange/v1/PFPholdAllBtnStatusChange.module';    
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
  ScheduleModule.forRoot(),UfModule, FusionAuthModule, TeModule,EnvDataModule,DFcomboCurrencySearchModule,DFtransactionModule,DFbeneficiaryListQueryModule,DFtransaction_transactionProductModule,DFtranCodeComboModule,DFsourceBatchTranModule,DFchequeScanQueryModule,DFcurrencyComboModule,DFcommentListModule,DFchequeBindQueryModule,DFtransactionProductStatusCountModule,DFjourneyModule,PFPbatchSaveProccessModule,PFPchangeStatusTranUpdateLogInsertModule,PFPgetSignatureInfoDetailsModule,PFPchangeStatusTranUpdateLogInsertWithContinueProcessModule,PFPscanValidationProcedureModule,PFPprepareBtnStatusChangeModule,PFPholdAllBtnStatusChangeModule,], 
  controllers: [AppController],
  providers: [AppService,CommonService,RuleService,CodeService,JwtService,JwtServices,RedisService,ConfigService,EnvData,PersistenceService,SwaggerGuard, {
      provide: APP_INTERCEPTOR,
      useClass: EncryptInterceptor,
    },
    { provide: APP_INTERCEPTOR, useClass: DecryptInterceptor },
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard
    }],
})
export class AppModule implements NestModule {
  configure() {}
}
