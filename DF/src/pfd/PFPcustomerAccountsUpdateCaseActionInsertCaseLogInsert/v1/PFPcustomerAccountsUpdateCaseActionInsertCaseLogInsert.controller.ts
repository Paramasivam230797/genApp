import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPcustomerAccountsUpdateCaseActionInsertCaseLogInsertController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPviewAccountDetailsv1CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_b7d01b34c9834fc49b5cf761e2f60a22_c2f87e80284546b28209b96f89a703a5111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPviewAccountDetailsv1CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_b7d01b34c9834fc49b5cf761e2f60a22_c2f87e80284546b28209b96f89a703a5111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_4518b1b7512642a68435e57a049a8456_dc0mw3gvjn6g0084f4w0_customer_accounts_insert_initiated') 
        async CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_4518b1b7512642a68435e57a049a8456_dc0mw3gvjn6g0084f4w0_customer_accounts_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_e35c839930424d44a7fc1956da48ce46_dc0mw3gvjn6g0084f4wg_case_action_insert_initiated') 
        async CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_e35c839930424d44a7fc1956da48ce46_dc0mw3gvjn6g0084f4wg_case_action_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_ed6ca1b8ad9445fcbecb2a6d61efd130_dc0mw3gvjn6g0084f4x0_case_log_insert_initiated') 
        async CT006PFPFDLAPLEAPcustomerAccountsUpdateCaseActionInsertCaseLogInsertv1_ed6ca1b8ad9445fcbecb2a6d61efd130_dc0mw3gvjn6g0084f4x0_case_log_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}