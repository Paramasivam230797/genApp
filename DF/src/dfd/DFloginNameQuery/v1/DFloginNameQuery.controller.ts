import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFloginNameQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('loginNameQuery_68c0997c3da54633b964661c162728f5_RequestInitiated') 
        async loginNameQuery_68c0997c3da54633b964661c162728f5_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}