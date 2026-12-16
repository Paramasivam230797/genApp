import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DForiginalBalanceComboController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('originalBalanceCombo_296864519fb638c252f90a3c4d5870ec_RequestInitiated') 
        async originalBalanceCombo_296864519fb638c252f90a3c4d5870ec_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}