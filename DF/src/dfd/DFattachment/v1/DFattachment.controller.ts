import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFattachmentController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('attachment_ebc0fc671a43488a9403bf13df127145_RequestInitiated') 
        async attachment_ebc0fc671a43488a9403bf13df127145_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}