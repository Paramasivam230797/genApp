import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcpTransactionBarchartQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cpTransactionBarchartQuery_8e458cd7bb544fe7848a7cc646dd5159_RequestInitiated') 
        async cpTransactionBarchartQuery_8e458cd7bb544fe7848a7cc646dd5159_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}