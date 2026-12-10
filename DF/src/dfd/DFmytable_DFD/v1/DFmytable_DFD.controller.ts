import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v14/te/dynamicFlow.service";

@Controller('df')
export class DFmytable_DFDController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('mytable_DFD_609531a082a0477781d8887e082b2dab_RequestInitiated') 
        async mytable_DFD_609531a082a0477781d8887e082b2dab_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}