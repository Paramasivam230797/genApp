import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFvenueNameComboController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('venueNameCombo_29167d8491f05796997c4844dfd22a00_RequestInitiated') 
        async venueNameCombo_29167d8491f05796997c4844dfd22a00_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}