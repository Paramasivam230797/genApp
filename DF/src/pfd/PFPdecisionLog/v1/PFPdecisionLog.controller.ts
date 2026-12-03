import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPdecisionLogController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPreviewv1CT006PFPFDLAPLEAPdecisionLogv1_0f80c0d70e0d4b5aabe25ef96b4a5082_89a924a87bf64af8a82bd2214970b100111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPreviewv1CT006PFPFDLAPLEAPdecisionLogv1_0f80c0d70e0d4b5aabe25ef96b4a5082_89a924a87bf64af8a82bd2214970b100111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPdecisionLogv1_ef47f10214944c81968153f86bd2bd7c_dc81ec91vk8g0087hdr0_apinode_initiated') 
        async CT006PFPFDLAPLEAPdecisionLogv1_ef47f10214944c81968153f86bd2bd7c_dc81ec91vk8g0087hdr0_apinode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}