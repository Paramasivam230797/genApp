import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPdocUploadController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPdocUploadv1CT006PFPFDLAPLEAPdocUploadv1_a6ff9315196248638b6e6fa0a5182990_ffb6e9a7b5c8e4270de6ff095cd63ec5111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPdocUploadv1CT006PFPFDLAPLEAPdocUploadv1_a6ff9315196248638b6e6fa0a5182990_ffb6e9a7b5c8e4270de6ff095cd63ec5111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPdocUploadv1_a7f28e5abe83425b913700b46d741b61_dc6nrmj1vk8g0087d9r0_apinode_initiated') 
        async CT006PFPFDLAPLEAPdocUploadv1_a7f28e5abe83425b913700b46d741b61_dc6nrmj1vk8g0087d9r0_apinode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}