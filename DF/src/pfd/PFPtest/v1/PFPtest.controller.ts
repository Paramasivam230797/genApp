import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPtestController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPtestv1CT006PFPFDLAPLEAPtestv1_85af7e20a2bc4d529f2ae0ce9d5df269_a8765881677f408483d99d8f5a1e4cd2111_HumanTask_initiated') 
        async CT006UFUFWLAPLEAPtestv1CT006PFPFDLAPLEAPtestv1_85af7e20a2bc4d529f2ae0ce9d5df269_a8765881677f408483d99d8f5a1e4cd2111_HumanTask_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPtestv1_466f50a18a1f4b3ca6a1d26666ae2b5a_dch1grvhqzcg0084f60g_api_node_initiated') 
        async CT006PFPFDLAPLEAPtestv1_466f50a18a1f4b3ca6a1d26666ae2b5a_dch1grvhqzcg0084f60g_api_node_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}