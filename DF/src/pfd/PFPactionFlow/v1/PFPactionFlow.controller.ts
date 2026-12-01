import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPactionFlowController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPactionFlowv1_23214cc6724649f6921eec1f718a4354_1ea8c29f7f214e5d8385dbd7b2717b7e111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPactionFlowv1_23214cc6724649f6921eec1f718a4354_1ea8c29f7f214e5d8385dbd7b2717b7e111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPactionFlowv1_5ee130de8b5c4f8c95bcc7260592defd_dc2q0181vk8g00875sbg_procedureexecutionnode_initiated') 
        async CT006PFPFDLAPLEAPactionFlowv1_5ee130de8b5c4f8c95bcc7260592defd_dc2q0181vk8g00875sbg_procedureexecutionnode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}