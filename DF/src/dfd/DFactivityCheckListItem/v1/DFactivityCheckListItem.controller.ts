import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFactivityCheckListItemController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('activityCheckListItem_c11ab378bb5d4d21bb5f3dbb52eb2efd_RequestInitiated') 
        async activityCheckListItem_c11ab378bb5d4d21bb5f3dbb52eb2efd_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}