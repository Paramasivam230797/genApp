import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcurrencyComboController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('currencyCombo_5a3799cb0cca49b798606d319417da10_RequestInitiated') 
        async currencyCombo_5a3799cb0cca49b798606d319417da10_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}