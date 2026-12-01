import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPfileUploadController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPfileUploadv1CT006PFPFDLAPLEAPfileUploadv1_89c98d901e1644a6bba08cb028fd3dc1_01572c95e541458e967dfa8d7fcedd0d111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPfileUploadv1CT006PFPFDLAPLEAPfileUploadv1_89c98d901e1644a6bba08cb028fd3dc1_01572c95e541458e967dfa8d7fcedd0d111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPfileUploadv1_593a955ed8654095b47b19459d6fe392_dbxfjm2ybrm0008gere0_apinode_initiated') 
        async CT006PFPFDLAPLEAPfileUploadv1_593a955ed8654095b47b19459d6fe392_dbxfjm2ybrm0008gere0_apinode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}