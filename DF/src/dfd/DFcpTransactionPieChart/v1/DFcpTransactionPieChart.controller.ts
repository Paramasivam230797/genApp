import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcpTransactionPieChartController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cpTransactionPieChart_a8e71b51479040f48518e9e075c1f57d_RequestInitiated') 
        async cpTransactionPieChart_a8e71b51479040f48518e9e075c1f57d_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}