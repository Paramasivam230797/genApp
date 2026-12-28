import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPchangeStatusTranUpdateLogInsertWithContinueProcessController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCStransactionManagementv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_5769b10ad2c341b69ca44462143bf99a_68f09e6fd56382a5bb95c683a760be00112_changestatusprocess_initiated') 
        async CT005UFUFWGSSCCStransactionManagementv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_5769b10ad2c341b69ca44462143bf99a_68f09e6fd56382a5bb95c683a760be00112_changestatusprocess_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_c7821175270742a18b114e3f6cb487d1_dbc6zbnrvk9000867y10_get_last_log_initiated') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_c7821175270742a18b114e3f6cb487d1_dbc6zbnrvk9000867y10_get_last_log_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_86b6ad1a39f247948ba426f70d4c2b81_dbc6zbnrvk9000867y1g_log_insert_initiated') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_86b6ad1a39f247948ba426f70d4c2b81_dbc6zbnrvk9000867y1g_log_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_e1ae632bee244af3a93d17beaf83bcc6_dbc6zbnrvk9000867y20_tran_update_initiated') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_e1ae632bee244af3a93d17beaf83bcc6_dbc6zbnrvk9000867y20_tran_update_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_4972e0e20e6448aba186019b9401c972_dbc6zbnrvk9000867y2g_continue_process_initiated') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertWithContinueProcessv1_4972e0e20e6448aba186019b9401c972_dbc6zbnrvk9000867y2g_continue_process_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}