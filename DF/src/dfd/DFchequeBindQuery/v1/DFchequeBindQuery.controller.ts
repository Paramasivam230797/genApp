import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFchequeBindQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('chequeBindQuery_684b2a43df6e43d19fec042e50204b31_RequestInitiated') 
        async chequeBindQuery_684b2a43df6e43d19fec042e50204b31_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}