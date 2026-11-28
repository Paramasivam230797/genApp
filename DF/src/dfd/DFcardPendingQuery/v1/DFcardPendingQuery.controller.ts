import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcardPendingQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cardPendingQuery_5498bdee3937b9b3e5602abb2ecdb4b0_RequestInitiated') 
        async cardPendingQuery_5498bdee3937b9b3e5602abb2ecdb4b0_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}