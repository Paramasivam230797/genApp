import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcustMobileNoComboQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('custMobileNoComboQuery_8da84fec10324774ade223c222f3a576_RequestInitiated') 
        async custMobileNoComboQuery_8da84fec10324774ade223c222f3a576_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}