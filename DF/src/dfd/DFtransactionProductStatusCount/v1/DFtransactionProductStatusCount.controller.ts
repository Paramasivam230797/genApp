import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFtransactionProductStatusCountController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('transactionProductStatusCount_90cc5b6f40344f6fbd9a4d6a6a21a8de_RequestInitiated') 
        async transactionProductStatusCount_90cc5b6f40344f6fbd9a4d6a6a21a8de_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}