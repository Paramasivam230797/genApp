import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFValidationController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('Validation_8ef59d6b7e15459f9c5b036ca4de2802_RequestInitiated') 
        async Validation_8ef59d6b7e15459f9c5b036ca4de2802_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}