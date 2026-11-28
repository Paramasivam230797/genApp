import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcardTotalQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cardTotalQuery_3ece9c920e8a4c53a1055f13d574f79c_RequestInitiated') 
        async cardTotalQuery_3ece9c920e8a4c53a1055f13d574f79c_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}