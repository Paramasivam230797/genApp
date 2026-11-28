import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcardFailedQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cardFailedQuery_546f9fb76be0ef10dd50d1824882a34f_RequestInitiated') 
        async cardFailedQuery_546f9fb76be0ef10dd50d1824882a34f_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}