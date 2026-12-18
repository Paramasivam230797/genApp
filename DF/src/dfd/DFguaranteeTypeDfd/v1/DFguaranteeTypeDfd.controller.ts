import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFguaranteeTypeDfdController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('guaranteeTypeDfd_f166c408be8748e285527406ea58360a_RequestInitiated') 
        async guaranteeTypeDfd_f166c408be8748e285527406ea58360a_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}