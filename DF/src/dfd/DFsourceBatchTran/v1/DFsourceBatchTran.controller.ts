import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFsourceBatchTranController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('sourceBatchTran_aff9c98985152a8fc80191cbe58b036e_RequestInitiated') 
        async sourceBatchTran_aff9c98985152a8fc80191cbe58b036e_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}