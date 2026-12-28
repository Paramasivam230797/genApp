import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPchangeStatusTranUpdateLogInsertController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCScommentScreenv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_017e3ec130804cb99cabedbda8a0372f111_HT_CT_INITIATED') 
        async CT005UFUFWGSSCCScommentScreenv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_017e3ec130804cb99cabedbda8a0372f111_HT_CT_INITIATED(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005UFUFWGSSCCStransactionRepairScreenv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_715c6cfee978034e8ab97ce0ece910d5111_changestatusprocess_initiated') 
        async CT005UFUFWGSSCCStransactionRepairScreenv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_715c6cfee978034e8ab97ce0ece910d5111_changestatusprocess_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005UFUFWGSSCCStransactionManagementv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_3770cf6c53614f169a709c915954f9c1111_changestatusprocess_initiated') 
        async CT005UFUFWGSSCCStransactionManagementv1CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_4f83c784506a9504e68ac06b5f2c1a7e_3770cf6c53614f169a709c915954f9c1111_changestatusprocess_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_991c3c00aa431df94f1bf9cf217c66d2_7294c8d3be974b27801004f3af31efca_get_last_log_initiated') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_991c3c00aa431df94f1bf9cf217c66d2_7294c8d3be974b27801004f3af31efca_get_last_log_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_824a51d13487729b30278acba103b6df_47b6c29668184c78a7964203f63f669f_GET_LAST_LOG_API_SUCCESS') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_824a51d13487729b30278acba103b6df_47b6c29668184c78a7964203f63f669f_GET_LAST_LOG_API_SUCCESS(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_314d005953d99bb77e5d17e31b08d3c1_d020d9b53d8c493f8ce01117bad1ef26_VGPHTLM_API_INSERT_SUCCESS') 
        async CT005PFPFDGSSCCSchangeStatusTranUpdateLogInsertv1_314d005953d99bb77e5d17e31b08d3c1_d020d9b53d8c493f8ce01117bad1ef26_VGPHTLM_API_INSERT_SUCCESS(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}