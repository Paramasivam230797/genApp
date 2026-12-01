import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPruleEvaluationController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPruleEvaluationv1_b8b3d1d1f03d4f049b42e8dd38cf4dfd_1357382df7e34530be1aad4bea72daba111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPdashboardv1CT006PFPFDLAPLEAPruleEvaluationv1_b8b3d1d1f03d4f049b42e8dd38cf4dfd_1357382df7e34530be1aad4bea72daba111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPruleEvaluationv1_39ab507546a8440090a2573b6a3122fb_dc0k438vjn6g0084f050_apinode_initiated') 
        async CT006PFPFDLAPLEAPruleEvaluationv1_39ab507546a8440090a2573b6a3122fb_dc0k438vjn6g0084f050_apinode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPruleEvaluationv1_0eebe8023230433f955000cf256380d1_dc0kv54vjn6g0084f1xg_action_note_initiated') 
        async CT006PFPFDLAPLEAPruleEvaluationv1_0eebe8023230433f955000cf256380d1_dc0kv54vjn6g0084f1xg_action_note_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}