import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFdateRangeComboQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('dateRangeComboQuery_b739098c8ea641a095956742abf4daff_RequestInitiated') 
        async dateRangeComboQuery_b739098c8ea641a095956742abf4daff_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}