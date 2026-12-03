import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFdecisionLogController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('decisionLog_bcae31607fc04a4a84588e58235aaa27_RequestInitiated') 
        async decisionLog_bcae31607fc04a4a84588e58235aaa27_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('decisionLog_52b3e4dbd0a6495ab6b36d8e73a39ab2_RequestInitiated') 
        async decisionLog_52b3e4dbd0a6495ab6b36d8e73a39ab2_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}