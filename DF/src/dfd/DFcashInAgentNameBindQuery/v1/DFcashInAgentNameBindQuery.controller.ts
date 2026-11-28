import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcashInAgentNameBindQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cashInAgentNameBindQuery_0bd277dee90b45a68e0b4d9d3f96775a_RequestInitiated') 
        async cashInAgentNameBindQuery_0bd277dee90b45a68e0b4d9d3f96775a_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}