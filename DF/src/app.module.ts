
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
import { DFavailableBalanceAmountModule } from './dfd/DFavailableBalanceAmount/v1/DFavailableBalanceAmount.module';    
import { DFcardTotalQueryModule } from './dfd/DFcardTotalQuery/v1/DFcardTotalQuery.module';    
import { DFcardSuccessQueryModule } from './dfd/DFcardSuccessQuery/v1/DFcardSuccessQuery.module';    
import { DFcardFailedQueryModule } from './dfd/DFcardFailedQuery/v1/DFcardFailedQuery.module';    
import { DFcardPendingQueryModule } from './dfd/DFcardPendingQuery/v1/DFcardPendingQuery.module';    
import { DFcardReturnedQueryModule } from './dfd/DFcardReturnedQuery/v1/DFcardReturnedQuery.module';    
import { DFdateRangeComboQueryModule } from './dfd/DFdateRangeComboQuery/v1/DFdateRangeComboQuery.module';    
import { DFrecentTransactionsQueryModule } from './dfd/DFrecentTransactionsQuery/v1/DFrecentTransactionsQuery.module';    
import { DFtransactionTypeComboQueryModule } from './dfd/DFtransactionTypeComboQuery/v1/DFtransactionTypeComboQuery.module';    
import { DFprocessStatusComboQueryModule } from './dfd/DFprocessStatusComboQuery/v1/DFprocessStatusComboQuery.module';    
import { DFcurrentDateTimeQueryModule } from './dfd/DFcurrentDateTimeQuery/v1/DFcurrentDateTimeQuery.module';    
import { DFloginNameQueryModule } from './dfd/DFloginNameQuery/v1/DFloginNameQuery.module';    
import { DFfromWalletCustQueryModule } from './dfd/DFfromWalletCustQuery/v1/DFfromWalletCustQuery.module';    
import { DFcpTransactionPieChartModule } from './dfd/DFcpTransactionPieChart/v1/DFcpTransactionPieChart.module';    
import { DFcashInAgentNameBindQueryModule } from './dfd/DFcashInAgentNameBindQuery/v1/DFcashInAgentNameBindQuery.module';    
import { DFviewAllTranQueryModule } from './dfd/DFviewAllTranQuery/v1/DFviewAllTranQuery.module';    
import { DFcustDetailGroupQueryModule } from './dfd/DFcustDetailGroupQuery/v1/DFcustDetailGroupQuery.module';    
import { DFcpTransactionBarchartQueryModule } from './dfd/DFcpTransactionBarchartQuery/v1/DFcpTransactionBarchartQuery.module';    
import { DFcashFromcustBindFunctionModule } from './dfd/DFcashFromcustBindFunction/v1/DFcashFromcustBindFunction.module';    
import { DFcustMobileNoComboQueryModule } from './dfd/DFcustMobileNoComboQuery/v1/DFcustMobileNoComboQuery.module';    
import { PFPconfirmPaymentProcessModule } from './pfd/PFPconfirmPaymentProcess/v1/PFPconfirmPaymentProcess.module';    
import { PFPcashRecivedcustChargeDetailModule } from './pfd/PFPcashRecivedcustChargeDetail/v1/PFPcashRecivedcustChargeDetail.module';    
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
  ScheduleModule.forRoot(),UfModule, FusionAuthModule, TeModule,EnvDataModule,DFavailableBalanceAmountModule,DFcardTotalQueryModule,DFcardSuccessQueryModule,DFcardFailedQueryModule,DFcardPendingQueryModule,DFcardReturnedQueryModule,DFdateRangeComboQueryModule,DFrecentTransactionsQueryModule,DFtransactionTypeComboQueryModule,DFprocessStatusComboQueryModule,DFcurrentDateTimeQueryModule,DFloginNameQueryModule,DFfromWalletCustQueryModule,DFcpTransactionPieChartModule,DFcashInAgentNameBindQueryModule,DFviewAllTranQueryModule,DFcustDetailGroupQueryModule,DFcpTransactionBarchartQueryModule,DFcashFromcustBindFunctionModule,DFcustMobileNoComboQueryModule,PFPconfirmPaymentProcessModule,PFPcashRecivedcustChargeDetailModule,], 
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
