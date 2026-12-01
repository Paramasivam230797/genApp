import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFdashboardListController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('dashboardList_382527e362094581a566f8d240c11a7c_RequestInitiated') 
        async dashboardList_382527e362094581a566f8d240c11a7c_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}