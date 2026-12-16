import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PoEvent } from "src/dto";
import { DynamicFlowService } from "src/Torus/v1/te/dynamicFlow.service";

@Controller('pf')
export class PFPcustomerInsertCustomerAccountUpdateCaseLogInsertController {
   constructor(
   private readonly dynamicFlowService:DynamicFlowService
   ){}

        @EventPattern('CT006UFUFWLAPLEAPviewAccountDetailsv1CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_5393a448862647abb2b8307d0fb80012_7ac19f949c3345998c8c9cbc043d20e3111_humantasknode_initiated') 
        async CT006UFUFWLAPLEAPviewAccountDetailsv1CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_5393a448862647abb2b8307d0fb80012_7ac19f949c3345998c8c9cbc043d20e3111_humantasknode_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_ae0dabaf981e446fb7b0f8443d83db8f_dbyqt60s6j5g008yafz0_customer_insert_initiated') 
        async CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_ae0dabaf981e446fb7b0f8443d83db8f_dbyqt60s6j5g008yafz0_customer_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_7d1f40bb83a643f8858e01978b2392d8_dbyqt60s6j5g008yafzg_customer_account_update_initiated') 
        async CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_7d1f40bb83a643f8858e01978b2392d8_dbyqt60s6j5g008yafzg_customer_account_update_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_3050a21af55b49469d2f847692ccbfa1_dbzf3s7s6j5g008ybj6g_case_log_insert_initiated') 
        async CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_3050a21af55b49469d2f847692ccbfa1_dbzf3s7s6j5g008ybj6g_case_log_insert_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
           @EventPattern('CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_c623943582984a6cbf9227c84958c374_dbyqt60s6j5g008yag00_db_node_initiated') 
        async CT006PFPFDLAPLEAPcustomerInsertCustomerAccountUpdateCaseLogInsertv1_c623943582984a6cbf9227c84958c374_dbyqt60s6j5g008yag00_db_node_initiated(input: PoEvent) { 
           return await this.dynamicFlowService.DynamicFlowProcess(input)
        }       
    
}