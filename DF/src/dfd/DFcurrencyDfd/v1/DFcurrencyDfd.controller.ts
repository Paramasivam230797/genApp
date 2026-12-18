import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcurrencyDfdController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('currencyDfd_53e0cd803fa74dcead5e691d08c73128_RequestInitiated') 
        async currencyDfd_53e0cd803fa74dcead5e691d08c73128_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}