

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react';
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import { AxiosService } from "@/app/components/axiosService";
import { codeExecution, validatedCondition } from '@/app/utils/codeExecution';
import { deleteAllCookies } from '@/app/components/cookieMgment';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { eventBus } from '@/app/eventBus';
import { getFilterProps,getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { Text } from '@/components/Text';
import { Checkbox } from '@/components/Checkbox';
import {Modal} from '@/components/Modal';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import { useGlobal } from '@/context/GlobalContext'
import UOmapperData from '@/context/dfdmapperContolnames.json';
import * as v from 'valibot';
import getErrorMessage from '@/app/utils/errorMessage';


const Checkboxcheckbox = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, string>>({name:'endorse',type:"text"});
  const toast:Function=useInfoMsg();
  const routes: AppRouterInstance = useRouter();
  let code:string='';
  const [allCode,setAllCode]=useState<any>("");

  // Validation
  const [error, setError] = useState<string>('');
  const [isRequiredData, setisRequiredData] = useState<boolean>(false);
  //showComponentAsPopup || showArtifactAsModal
 /////////////
   //another screen
  const {groupb130a, setgroupb130a}= useContext(TotalContext) as TotalContextProps;  
  const {groupb130aProps, setgroupb130aProps}= useContext(TotalContext) as TotalContextProps;  
  const {header_group6dfa8, setheader_group6dfa8}= useContext(TotalContext) as TotalContextProps;  
  const {header_group6dfa8Props, setheader_group6dfa8Props}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group0425e, settransaction_tab_group0425e}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group0425eProps, settransaction_tab_group0425eProps}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group6b08b, setdynamic_button_group6b08b}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group6b08bProps, setdynamic_button_group6b08bProps}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infof6f5d, setcheque_infof6f5d}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infof6f5dProps, setcheque_infof6f5dProps}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grp7d02f, setcheque_info_grp7d02f}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grp7d02fProps, setcheque_info_grp7d02fProps}= useContext(TotalContext) as TotalContextProps;  
  const {cr_account9248c, setcr_account9248c}= useContext(TotalContext) as TotalContextProps;  
  const {cr_named4c8f, setcr_named4c8f}= useContext(TotalContext) as TotalContextProps;  
  const {dr_amount05946, setdr_amount05946}= useContext(TotalContext) as TotalContextProps;  
  const {acc_no_details2ad9b, setacc_no_details2ad9b}= useContext(TotalContext) as TotalContextProps;  
  const {checknocf964, setchecknocf964}= useContext(TotalContext) as TotalContextProps;  
  const {routingno28bd8, setroutingno28bd8}= useContext(TotalContext) as TotalContextProps;  
  const {checkdigit98f9f, setcheckdigit98f9f}= useContext(TotalContext) as TotalContextProps;  
  const {tran_code5948f, settran_code5948f}= useContext(TotalContext) as TotalContextProps;  
  const {accountnoa8be7, setaccountnoa8be7}= useContext(TotalContext) as TotalContextProps;  
  const {dr_customer_namee5472, setdr_customer_namee5472}= useContext(TotalContext) as TotalContextProps;  
  const {clr_house_type_combobox5385e, setclr_house_type_combobox5385e}= useContext(TotalContext) as TotalContextProps;  
  const {customwidgetdd6c2, setcustomwidgetdd6c2}= useContext(TotalContext) as TotalContextProps;  
  const {checkbox07cf6, setcheckbox07cf6}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_group32fc0, setcheck_scan_group32fc0}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_group32fc0Props, setcheck_scan_group32fc0Props}= useContext(TotalContext) as TotalContextProps;  
  const {details_groupbe5be, setdetails_groupbe5be}= useContext(TotalContext) as TotalContextProps;  
  const {details_groupbe5beProps, setdetails_groupbe5beProps}= useContext(TotalContext) as TotalContextProps;  
  const {details_info325a6, setdetails_info325a6}= useContext(TotalContext) as TotalContextProps;  
  const {details_info325a6Props, setdetails_info325a6Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_groupf9709, setcheque_info_groupf9709}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_groupf9709Props, setcheque_info_groupf9709Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_groupe95c3, setcheque_info_tab_groupe95c3}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_groupe95c3Props, setcheque_info_tab_groupe95c3Props}= useContext(TotalContext) as TotalContextProps;  
  const {failuers_tab_headerc581d, setfailuers_tab_headerc581d}= useContext(TotalContext) as TotalContextProps;  
  const {failuers_tab_headerc581dProps, setfailuers_tab_headerc581dProps}= useContext(TotalContext) as TotalContextProps;  
  const {failuers_tableeb197, setfailuers_tableeb197}= useContext(TotalContext) as TotalContextProps;  
  const {failuers_tableeb197Props, setfailuers_tableeb197Props}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_list64677, setvaildation_list64677}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_list64677Props, setvaildation_list64677Props}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_table6a149, setvaildation_table6a149}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_table6a149Props, setvaildation_table6a149Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_ist501b2, setcomment_ist501b2}= useContext(TotalContext) as TotalContextProps;  
  const {comment_ist501b2Props, setcomment_ist501b2Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_table9febb, setcomment_table9febb}= useContext(TotalContext) as TotalContextProps;  
  const {comment_table9febbProps, setcomment_table9febbProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info0d144, settran_info0d144}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info0d144Props, settran_info0d144Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_group8208b, settran_info_group8208b}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_group8208bProps, settran_info_group8208bProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_tablefb8c4, settran_info_tablefb8c4}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_tablefb8c4Props, settran_info_tablefb8c4Props}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info2a86d, setrejected_info2a86d}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info2a86dProps, setrejected_info2a86dProps}= useContext(TotalContext) as TotalContextProps;  
  const {reject_info31645, setreject_info31645}= useContext(TotalContext) as TotalContextProps;  
  const {reject_info31645Props, setreject_info31645Props}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_listbfa34, setrejected_info_listbfa34}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_listbfa34Props, setrejected_info_listbfa34Props}= useContext(TotalContext) as TotalContextProps;  
  //////////////

    const handleOnLoad=async()=>{
    const current = cheque_info_grp7d02f?.endorse;
    if(current === undefined || current === null){
      setcheque_info_grp7d02f((prev: any) => {
        // re-check against the freshest state, not the closure
        if (prev?.endorse !== undefined && prev?.endorse !== null) return prev;
        return { ...prev, endorse: false };
      });
    }
  }

  const handleMapperValue=async()=>{
    try{
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "c85a54df4c9e4181a2e43e598657d02f",
        "95cb2346fece4c7f8d2601a2cac07cf6"
      );
      if(orchestrationData?.data?.code)
      {
        setAllCode(orchestrationData?.data?.code);
      }
    }catch(err){
      console.log(err)
    }
  }

  useEffect(()=>{
    handleMapperValue()
  },[checkbox07cf6?.refresh])

  useEffect(()=>{
    if (cheque_info_grp7d02f?.endorse === undefined) {
      setcheque_info_grp7d02f((prev: any) => ({ ...prev, endorse: false }));
    }
  },[])


  // Re-seed the default whenever the group object is replaced (reset to {},
  // wholesale overwrite, custom code), so the default can never be clobbered.
  useEffect(()=>{
    handleOnLoad();
  },[cheque_info_grp7d02f])

  const handleChange=async(checked:boolean)=>{
    
    try{
    setIsProcessing(true);
    setcheque_info_grp7d02f((prev: any) => ({ ...prev, endorse: checked }));
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }
  
  const handleBlur=async(e:any)=>{
    try{
    setIsProcessing(true);
    code = allCode;
    if (code != '') {
      let codeStates: any = {};
            codeStates['group']  = groupb130a;
            codeStates['setgroup'] = setgroupb130a;
            codeStates['header_group']  = header_group6dfa8;
            codeStates['setheader_group'] = setheader_group6dfa8;
            codeStates['dynamic_button_group']  = dynamic_button_group6b08b;
            codeStates['setdynamic_button_group'] = setdynamic_button_group6b08b;
            codeStates['cheque_info_grp']  = cheque_info_grp7d02f;
            codeStates['setcheque_info_grp'] = setcheque_info_grp7d02f;
            codeStates['check_scan_group']  = check_scan_group32fc0;
            codeStates['setcheck_scan_group'] = setcheck_scan_group32fc0;
            codeStates['details_group']  = details_groupbe5be;
            codeStates['setdetails_group'] = setdetails_groupbe5be;
            codeStates['details_info']  = details_info325a6;
            codeStates['setdetails_info'] = setdetails_info325a6;
            codeStates['cheque_info_group']  = cheque_info_groupf9709;
            codeStates['setcheque_info_group'] = setcheque_info_groupf9709;
            codeStates['failuers_table']  = failuers_tableeb197;
            codeStates['setfailuers_table'] = setfailuers_tableeb197;
            codeStates['vaildation_table']  = vaildation_table6a149;
            codeStates['setvaildation_table'] = setvaildation_table6a149;
            codeStates['comment_table']  = comment_table9febb;
            codeStates['setcomment_table'] = setcomment_table9febb;
            codeStates['tran_info_group']  = tran_info_group8208b;
            codeStates['settran_info_group'] = settran_info_group8208b;
            codeStates['tran_info_table']  = tran_info_tablefb8c4;
            codeStates['settran_info_table'] = settran_info_tablefb8c4;
            codeStates['reject_info']  = reject_info31645;
            codeStates['setreject_info'] = setreject_info31645;
            codeStates['rejected_info_list']  = rejected_info_listbfa34;
            codeStates['setrejected_info_list'] = setrejected_info_listbfa34;
    codeExecution(code,codeStates);
    }
    }catch (err: any) {
      setIsProcessing(false);
      if(typeof err == 'string')
        toast(getErrorMessage(err), 'danger');
      else
        toast(getErrorMessage(err), 'danger');
    }finally{
      setIsProcessing(false);
    }
  }

  if (checkbox07cf6?.isHidden) {
    return <></>;
  }
  return (
    <div 
       style={{gridColumn: `10 / 14`,gridRow: `52 / 60`, gap:``, height: `100%`, overflow: 'auto'}} >
    <Checkbox 
      className=""
      contentAlign={"center"}
      value={cheque_info_grp7d02f?.endorse ?? false}
      checked={cheque_info_grp7d02f?.endorse ?? false}
      disabled= {checkbox07cf6?.isDisabled ? true : false}
      content = {'Endorse'}
      onChange={handleChange}
      onBlur={handleBlur}
    />
    </div>
  )
}

export default Checkboxcheckbox;
