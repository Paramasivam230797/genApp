import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcountryDfdController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('countryDfd_00d6d4dc7680434c8039c07f24989dd3_RequestInitiated') 
        async countryDfd_00d6d4dc7680434c8039c07f24989dd3_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}