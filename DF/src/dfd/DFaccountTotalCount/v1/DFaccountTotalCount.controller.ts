import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFaccountTotalCountController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('accountTotalCount_2a15668096a04bb0ba11d16c4edf0105_RequestInitiated') 
        async accountTotalCount_2a15668096a04bb0ba11d16c4edf0105_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}