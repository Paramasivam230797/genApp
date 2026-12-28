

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
  const [dynamicStateandType,setDynamicStateandType]=useState<Record<string, string>>({name:'checkbox',type:"text"});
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
  const {group0a16c, setgroup0a16c}= useContext(TotalContext) as TotalContextProps;  
  const {group0a16cProps, setgroup0a16cProps}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group55713, settransaction_tab_group55713}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group55713Props, settransaction_tab_group55713Props}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group023b8, setdynamic_button_group023b8}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group023b8Props, setdynamic_button_group023b8Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infof37da, setcheque_infof37da}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infof37daProps, setcheque_infof37daProps}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grpaf3b6, setcheque_info_grpaf3b6}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grpaf3b6Props, setcheque_info_grpaf3b6Props}= useContext(TotalContext) as TotalContextProps;  
  const {cr_account22ad9, setcr_account22ad9}= useContext(TotalContext) as TotalContextProps;  
  const {cr_name211e1, setcr_name211e1}= useContext(TotalContext) as TotalContextProps;  
  const {amountadcb0, setamountadcb0}= useContext(TotalContext) as TotalContextProps;  
  const {acc_no_details15a83, setacc_no_details15a83}= useContext(TotalContext) as TotalContextProps;  
  const {check_no409c3, setcheck_no409c3}= useContext(TotalContext) as TotalContextProps;  
  const {dr_bank_codecc791, setdr_bank_codecc791}= useContext(TotalContext) as TotalContextProps;  
  const {check_digit405e7, setcheck_digit405e7}= useContext(TotalContext) as TotalContextProps;  
  const {tran_code7b520, settran_code7b520}= useContext(TotalContext) as TotalContextProps;  
  const {dr_account482d0, setdr_account482d0}= useContext(TotalContext) as TotalContextProps;  
  const {dr_name77e0c, setdr_name77e0c}= useContext(TotalContext) as TotalContextProps;  
  const {checkbox0002d, setcheckbox0002d}= useContext(TotalContext) as TotalContextProps;  
  const {uuidc486a, setuuidc486a}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_groupb3bc5, setcheck_scan_groupb3bc5}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_groupb3bc5Props, setcheck_scan_groupb3bc5Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_group6a981, setcheque_info_group6a981}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_group6a981Props, setcheque_info_group6a981Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_groupb732b, setcheque_info_tab_groupb732b}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_groupb732bProps, setcheque_info_tab_groupb732bProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_tabdce41, settran_tabdce41}= useContext(TotalContext) as TotalContextProps;  
  const {tran_tabdce41Props, settran_tabdce41Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_table1e1a3, settran_table1e1a3}= useContext(TotalContext) as TotalContextProps;  
  const {tran_table1e1a3Props, settran_table1e1a3Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_ist49399, setcomment_ist49399}= useContext(TotalContext) as TotalContextProps;  
  const {comment_ist49399Props, setcomment_ist49399Props}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_table15c4a, setvaildation_table15c4a}= useContext(TotalContext) as TotalContextProps;  
  const {vaildation_table15c4aProps, setvaildation_table15c4aProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_infobe732, settran_infobe732}= useContext(TotalContext) as TotalContextProps;  
  const {tran_infobe732Props, settran_infobe732Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_groupf89c3, settran_info_groupf89c3}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_groupf89c3Props, settran_info_groupf89c3Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_tablea99c0, settran_info_tablea99c0}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_tablea99c0Props, settran_info_tablea99c0Props}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_infode532, setrejected_infode532}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_infode532Props, setrejected_infode532Props}= useContext(TotalContext) as TotalContextProps;  
  const {reject_infoefea4, setreject_infoefea4}= useContext(TotalContext) as TotalContextProps;  
  const {reject_infoefea4Props, setreject_infoefea4Props}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_list2143b, setrejected_info_list2143b}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_list2143bProps, setrejected_info_list2143bProps}= useContext(TotalContext) as TotalContextProps;  
  //////////////

    const handleOnLoad=async()=>{
    const current = cheque_info_grpaf3b6?.checkbox;
    if(current === undefined || current === null){
      setcheque_info_grpaf3b6((prev: any) => {
        // re-check against the freshest state, not the closure
        if (prev?.checkbox !== undefined && prev?.checkbox !== null) return prev;
        return { ...prev, checkbox: false };
      });
    }
  }

  const handleMapperValue=async()=>{
    try{
      const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "50f332d59f651385fe4588c1429af3b6",
        "3730a46bc672525f99d787b12070002d"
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
  },[checkbox0002d?.refresh])

  useEffect(()=>{
    if (cheque_info_grpaf3b6?.checkbox === undefined) {
      setcheque_info_grpaf3b6((prev: any) => ({ ...prev, checkbox: false }));
    }
  },[])


  // Re-seed the default whenever the group object is replaced (reset to {},
  // wholesale overwrite, custom code), so the default can never be clobbered.
  useEffect(()=>{
    handleOnLoad();
  },[cheque_info_grpaf3b6])

  const handleChange=async(checked:boolean)=>{
    
    try{
    setIsProcessing(true);
    setcheque_info_grpaf3b6((prev: any) => ({ ...prev, checkbox: checked }));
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
            codeStates['group']  = group0a16c;
            codeStates['setgroup'] = setgroup0a16c;
            codeStates['dynamic_button_group']  = dynamic_button_group023b8;
            codeStates['setdynamic_button_group'] = setdynamic_button_group023b8;
            codeStates['cheque_info_grp']  = cheque_info_grpaf3b6;
            codeStates['setcheque_info_grp'] = setcheque_info_grpaf3b6;
            codeStates['check_scan_group']  = check_scan_groupb3bc5;
            codeStates['setcheck_scan_group'] = setcheck_scan_groupb3bc5;
            codeStates['cheque_info_group']  = cheque_info_group6a981;
            codeStates['setcheque_info_group'] = setcheque_info_group6a981;
            codeStates['tran_table']  = tran_table1e1a3;
            codeStates['settran_table'] = settran_table1e1a3;
            codeStates['vaildation_table']  = vaildation_table15c4a;
            codeStates['setvaildation_table'] = setvaildation_table15c4a;
            codeStates['tran_info_group']  = tran_info_groupf89c3;
            codeStates['settran_info_group'] = settran_info_groupf89c3;
            codeStates['tran_info_table']  = tran_info_tablea99c0;
            codeStates['settran_info_table'] = settran_info_tablea99c0;
            codeStates['reject_info']  = reject_infoefea4;
            codeStates['setreject_info'] = setreject_infoefea4;
            codeStates['rejected_info_list']  = rejected_info_list2143b;
            codeStates['setrejected_info_list'] = setrejected_info_list2143b;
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

  if (checkbox0002d?.isHidden) {
    return <></>;
  }
  return (
    <div 
       style={{gridColumn: `2 / 7`,gridRow: `56 / 64`, gap:``, height: `100%`, overflow: 'auto'}} >
    <Checkbox 
      className=""
      contentAlign={"center"}
      value={cheque_info_grpaf3b6?.checkbox ?? false}
      checked={cheque_info_grpaf3b6?.checkbox ?? false}
      disabled= {checkbox0002d?.isDisabled ? true : false}
      content = {'Endorse'}
      onChange={handleChange}
      onBlur={handleBlur}
    />
    </div>
  )
}

export default Checkboxcheckbox;
