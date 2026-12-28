import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFchequeScanQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('chequeScanQuery_2033b980bcd049d5bdc6cb0567424e47_RequestInitiated') 
        async chequeScanQuery_2033b980bcd049d5bdc6cb0567424e47_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}