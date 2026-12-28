import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFjourneyController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('journey_a9cc5a28222153f2a70cc06c64e3c76a_RequestInitiated') 
        async journey_a9cc5a28222153f2a70cc06c64e3c76a_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}