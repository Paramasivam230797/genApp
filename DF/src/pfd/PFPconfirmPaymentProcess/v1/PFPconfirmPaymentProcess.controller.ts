import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPconfirmPaymentProcessController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWVPPTPSagentPortalv1CT005PFPFDVPPTPSconfirmPaymentProcessv1_b8d3526917494b71ae875e7af7b7ce55_4122a121e97c43adaf3fd486c12731d2111_htconfrimpayment_initiated') 
        async CT005UFUFWVPPTPSagentPortalv1CT005PFPFDVPPTPSconfirmPaymentProcessv1_b8d3526917494b71ae875e7af7b7ce55_4122a121e97c43adaf3fd486c12731d2111_htconfrimpayment_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005UFUFWVPPTPScustomerPortalv1CT005PFPFDVPPTPSconfirmPaymentProcessv1_b8d3526917494b71ae875e7af7b7ce55_4960083f722a48148eee14cd54f810cb111_htconfrimpayment_initiated') 
        async CT005UFUFWVPPTPScustomerPortalv1CT005PFPFDVPPTPSconfirmPaymentProcessv1_b8d3526917494b71ae875e7af7b7ce55_4960083f722a48148eee14cd54f810cb111_htconfrimpayment_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDVPPTPSconfirmPaymentProcessv1_2d4d26fb97e4480f909900d8c72357ce_dc4pstf1vk8g0087a5w0_confrim_pin_api_node_initiated') 
        async CT005PFPFDVPPTPSconfirmPaymentProcessv1_2d4d26fb97e4480f909900d8c72357ce_dc4pstf1vk8g0087a5w0_confrim_pin_api_node_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}