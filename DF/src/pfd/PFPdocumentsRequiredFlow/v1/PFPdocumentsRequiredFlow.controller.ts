import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPdocumentsRequiredFlowController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPdocumentsRequiredFlowv1_a61f3235c67048ea9f75112b49c1426f_decc493cb89b41f88b4535bfb40678d4111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPdocumentsRequiredFlowv1_a61f3235c67048ea9f75112b49c1426f_decc493cb89b41f88b4535bfb40678d4111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPdocumentsRequiredFlowv1_3ce3b70265764253baf8edbcefeb1152_dc77tf91vk8g0087emng_documentsrequired_initiated') 
        async CT006PFPFDLAPLEAPdocumentsRequiredFlowv1_3ce3b70265764253baf8edbcefeb1152_dc77tf91vk8g0087emng_documentsrequired_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}