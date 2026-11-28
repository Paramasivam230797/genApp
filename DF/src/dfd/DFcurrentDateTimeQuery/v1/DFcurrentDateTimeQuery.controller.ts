import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcurrentDateTimeQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('currentDateTimeQuery_bf5676f11a864584812d80f54283d8e1_RequestInitiated') 
        async currentDateTimeQuery_bf5676f11a864584812d80f54283d8e1_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}