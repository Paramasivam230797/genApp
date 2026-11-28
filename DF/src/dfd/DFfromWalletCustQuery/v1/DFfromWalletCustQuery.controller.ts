import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFfromWalletCustQueryController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('fromWalletCustQuery_ae70d957df7546f4bb72a7a4ba01024a_RequestInitiated') 
        async fromWalletCustQuery_ae70d957df7546f4bb72a7a4ba01024a_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}