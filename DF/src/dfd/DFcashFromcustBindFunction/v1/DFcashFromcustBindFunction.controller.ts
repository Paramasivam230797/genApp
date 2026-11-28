import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcashFromcustBindFunctionController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cashFromcustBindFunction_a03b91956cca427fb65d1596ddae8a98_RequestInitiated') 
        async cashFromcustBindFunction_a03b91956cca427fb65d1596ddae8a98_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}