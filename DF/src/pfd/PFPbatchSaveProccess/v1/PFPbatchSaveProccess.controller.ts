import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPbatchSaveProccessController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCSbatchScreenProcessv1CT005PFPFDGSSCCSbatchSaveProccessv1_1ab05f44eafb41ba9b6bdc7854f41c8d_f881cc5066b14e0bbfad44f9a6f3494111121_humantasknode_initiated') 
        async CT005UFUFWGSSCCSbatchScreenProcessv1CT005PFPFDGSSCCSbatchSaveProccessv1_1ab05f44eafb41ba9b6bdc7854f41c8d_f881cc5066b14e0bbfad44f9a6f3494111121_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSbatchSaveProccessv1_c3053ca7f09845ec8334e3a0d77fa761_db6dm99rvk9000862630_apinode_initiated') 
        async CT005PFPFDGSSCCSbatchSaveProccessv1_c3053ca7f09845ec8334e3a0d77fa761_db6dm99rvk9000862630_apinode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}