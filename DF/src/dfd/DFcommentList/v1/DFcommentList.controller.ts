import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('df')
export class DFcommentListController {
   constructor(private readonly dynamicFlowService:DynamicFlowService){}

        @EventPattern('commentList_71c13f42be974f0992dabfb632391cc8_RequestInitiated') 
        async commentList_71c13f42be974f0992dabfb632391cc8_RequestInitiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}