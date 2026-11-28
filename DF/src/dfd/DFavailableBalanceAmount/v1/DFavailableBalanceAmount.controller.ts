import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFavailableBalanceAmountController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('availableBalanceAmount_63472d08d9e3416eb56bae16cc8b1c9e_RequestInitiated') 
        async availableBalanceAmount_63472d08d9e3416eb56bae16cc8b1c9e_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}