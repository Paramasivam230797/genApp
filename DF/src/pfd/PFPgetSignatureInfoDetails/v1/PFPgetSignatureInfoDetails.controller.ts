import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPgetSignatureInfoDetailsController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCStransactionRepairScreenv1CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_657c7892c6c4428885fc8ba59ba970b9_7e74554b2c8745a1b1575f8cccc6b5741112_HumanTask_initiated') 
        async CT005UFUFWGSSCCStransactionRepairScreenv1CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_657c7892c6c4428885fc8ba59ba970b9_7e74554b2c8745a1b1575f8cccc6b5741112_HumanTask_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_820755a8027d404eaf7484e3586b10f7_dchrhwqhqzcg0084hj6g_api_node_initiated') 
        async CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_820755a8027d404eaf7484e3586b10f7_dchrhwqhqzcg0084hj6g_api_node_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_21cbbe99a3b7408fa478d01c6fdeed4b_dchrhwqhqzcg0084hj70_outputnode_initiated') 
        async CT005PFPFDGSSCCSgetSignatureInfoDetailsv1_21cbbe99a3b7408fa478d01c6fdeed4b_dchrhwqhqzcg0084hj70_outputnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}