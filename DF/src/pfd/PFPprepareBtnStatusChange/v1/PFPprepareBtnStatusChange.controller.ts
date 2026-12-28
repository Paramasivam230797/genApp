import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPprepareBtnStatusChangeController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSprepareBtnStatusChangev1_3e771a909d7046f1ad387c4ae3c7744c_8f91b1b4003342199cbb67c7c617760e111_HumanTask_initiated') 
        async CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSprepareBtnStatusChangev1_3e771a909d7046f1ad387c4ae3c7744c_8f91b1b4003342199cbb67c7c617760e111_HumanTask_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSprepareBtnStatusChangev1_92d648960184442f90b2cdb3a0ea10f9_dcn11ky7cyng0087zang_dbnode_initiated') 
        async CT005PFPFDGSSCCSprepareBtnStatusChangev1_92d648960184442f90b2cdb3a0ea10f9_dcn11ky7cyng0087zang_dbnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}