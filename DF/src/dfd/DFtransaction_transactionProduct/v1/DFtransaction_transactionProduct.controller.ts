import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFtransaction_transactionProductController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('transaction_transactionProduct_ab6189ac4c854b18ae4838798300c083_RequestInitiated') 
        async transaction_transactionProduct_ab6189ac4c854b18ae4838798300c083_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}