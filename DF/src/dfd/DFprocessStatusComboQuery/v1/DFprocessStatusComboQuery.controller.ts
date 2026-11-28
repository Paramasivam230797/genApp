import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFprocessStatusComboQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('processStatusComboQuery_bfbe0e104f714044b0716c903e64e358_RequestInitiated') 
        async processStatusComboQuery_bfbe0e104f714044b0716c903e64e358_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}