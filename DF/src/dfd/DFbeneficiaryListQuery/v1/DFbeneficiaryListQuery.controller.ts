import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFbeneficiaryListQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('beneficiaryListQuery_10dbf527a1e440d0ad7c472b480587b9_RequestInitiated') 
        async beneficiaryListQuery_10dbf527a1e440d0ad7c472b480587b9_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}