import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPcashRecivedcustChargeDetailController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWVPPTPSagentPortalv1CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_561486129fd14fba8abc8a8146afd5b0_0e4cdfe0bee04c0aaf188c5ec46f5dc8111_humantasknode_initiated') 
        async CT005UFUFWVPPTPSagentPortalv1CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_561486129fd14fba8abc8a8146afd5b0_0e4cdfe0bee04c0aaf188c5ec46f5dc8111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_6213873ff7914df49277f95f938533ed_dc5763g1vk8g0087ah5g_dbnode_initiated') 
        async CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_6213873ff7914df49277f95f938533ed_dc5763g1vk8g0087ah5g_dbnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_f42873e6a49c478a8c3405da982ade27_dc5820r1vk8g0087asfg_dbnode_initiated') 
        async CT005PFPFDVPPTPScashRecivedcustChargeDetailv1_f42873e6a49c478a8c3405da982ade27_dc5820r1vk8g0087asfg_dbnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}