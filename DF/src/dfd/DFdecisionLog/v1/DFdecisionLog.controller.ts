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
    
}