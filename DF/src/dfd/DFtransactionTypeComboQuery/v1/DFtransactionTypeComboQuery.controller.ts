import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFtransactionTypeComboQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('transactionTypeComboQuery_8c254e9f0a9a4d4f919835ab2c42e55d_RequestInitiated') 
        async transactionTypeComboQuery_8c254e9f0a9a4d4f919835ab2c42e55d_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}