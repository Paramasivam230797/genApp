import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcardReturnedQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('cardReturnedQuery_e82e9b5ccd282864244ca6c08f167701_RequestInitiated') 
        async cardReturnedQuery_e82e9b5ccd282864244ca6c08f167701_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}