import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcustDetailGroupQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('custDetailGroupQuery_ccd3709d9d6a446bb4e60c71b61a99d7_RequestInitiated') 
        async custDetailGroupQuery_ccd3709d9d6a446bb4e60c71b61a99d7_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}