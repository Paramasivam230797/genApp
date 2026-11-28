import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcardSuccessQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cardSuccessQuery_8c52992212132d2379b3b5806aca9f29_RequestInitiated') 
        async cardSuccessQuery_8c52992212132d2379b3b5806aca9f29_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}