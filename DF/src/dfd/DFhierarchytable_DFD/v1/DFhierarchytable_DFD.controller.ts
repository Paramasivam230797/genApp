import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v14/te/dynamicFlow.service";

@Controller('df')
export class DFhierarchytable_DFDController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('hierarchytable_DFD_2a6a58fcba7045dbb9402015b43e0cb6_RequestInitiated') 
        async hierarchytable_DFD_2a6a58fcba7045dbb9402015b43e0cb6_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}