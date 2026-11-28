import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFrecentTransactionsQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('recentTransactionsQuery_7b7323615cbb45e7a0388f7b5f9d3770_RequestInitiated') 
        async recentTransactionsQuery_7b7323615cbb45e7a0388f7b5f9d3770_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}