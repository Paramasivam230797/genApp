import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFfilesComboController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('filesCombo_5c7f1a98ecd95f369db70dd21aa3607c_RequestInitiated') 
        async filesCombo_5c7f1a98ecd95f369db70dd21aa3607c_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}