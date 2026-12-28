import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPscanValidationProcedureController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSscanValidationProcedurev1_6e4fbd6846334eb09994a07a67cc22b6_6462a99370fd49c88bf16a8f2861f480111_humantasknode_initiated') 
        async CT005UFUFWGSSCCStransactionProductv1CT005PFPFDGSSCCSscanValidationProcedurev1_6e4fbd6846334eb09994a07a67cc22b6_6462a99370fd49c88bf16a8f2861f480111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT005PFPFDGSSCCSscanValidationProcedurev1_79fb69c2de6446df9b0b69395c9d823a_dbzdms3s6j5g008ybbw0_procedureexecutionnode_initiated') 
        async CT005PFPFDGSSCCSscanValidationProcedurev1_79fb69c2de6446df9b0b69395c9d823a_dbzdms3s6j5g008ybbw0_procedureexecutionnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}