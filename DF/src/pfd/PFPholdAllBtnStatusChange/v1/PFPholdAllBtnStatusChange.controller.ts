import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPholdAllBtnStatusChangeController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSholdAllBtnStatusChangev1_87114e612d76426cad12023937f28f73_8fa6b4ece6c1427f9c78ef1f67d5cbf0111_HumanTask_initiated') 
        async CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSholdAllBtnStatusChangev1_87114e612d76426cad12023937f28f73_8fa6b4ece6c1427f9c78ef1f67d5cbf0111_HumanTask_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSholdAllBtnStatusChangev1_51b027ce902640ebb9366d90a3d21959_dcntrnj7cyng00882nr0_dbnode_initiated') 
        async CT005PFPFDGSSCCSholdAllBtnStatusChangev1_51b027ce902640ebb9366d90a3d21959_dcntrnj7cyng00882nr0_dbnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}