import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFviewAllTranQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('viewAllTranQuery_f71582744ef64ea4b4a43fa2c76180f6_RequestInitiated') 
        async viewAllTranQuery_f71582744ef64ea4b4a43fa2c76180f6_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}