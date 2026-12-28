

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
  const {group56f6c, setgroup56f6c}= useContext(TotalContext) as TotalContextProps;  
  const {group56f6cProps, setgroup56f6cProps}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group281e7, settransaction_tab_group281e7}= useContext(TotalContext) as TotalContextProps;  
  const {transaction_tab_group281e7Props, settransaction_tab_group281e7Props}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group08eab, setdynamic_button_group08eab}= useContext(TotalContext) as TotalContextProps;  
  const {dynamic_button_group08eabProps, setdynamic_button_group08eabProps}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infoa32be, setcheque_infoa32be}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_infoa32beProps, setcheque_infoa32beProps}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grp6197e, setcheque_info_grp6197e}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_grp6197eProps, setcheque_info_grp6197eProps}= useContext(TotalContext) as TotalContextProps;  
  const {cr_accountcfde3, setcr_accountcfde3}= useContext(TotalContext) as TotalContextProps;  
  const {cr_name5b716, setcr_name5b716}= useContext(TotalContext) as TotalContextProps;  
  const {amount611e0, setamount611e0}= useContext(TotalContext) as TotalContextProps;  
  const {acc_no_details625b1, setacc_no_details625b1}= useContext(TotalContext) as TotalContextProps;  
  const {checknob551c, setchecknob551c}= useContext(TotalContext) as TotalContextProps;  
  const {routingnoe9033, setroutingnoe9033}= useContext(TotalContext) as TotalContextProps;  
  const {checkdigit35901, setcheckdigit35901}= useContext(TotalContext) as TotalContextProps;  
  const {tran_code01360, settran_code01360}= useContext(TotalContext) as TotalContextProps;  
  const {dr_account955c6, setdr_account955c6}= useContext(TotalContext) as TotalContextProps;  
  const {dr_name3871c, setdr_name3871c}= useContext(TotalContext) as TotalContextProps;  
  const {checkboxa7be4, setcheckboxa7be4}= useContext(TotalContext) as TotalContextProps;  
  const {signature_screen8ed0c, setsignature_screen8ed0c}= useContext(TotalContext) as TotalContextProps;  
  const {uuidd922b, setuuidd922b}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_groupfd764, setcheck_scan_groupfd764}= useContext(TotalContext) as TotalContextProps;  
  const {check_scan_groupfd764Props, setcheck_scan_groupfd764Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_group81049, setcheque_info_group81049}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_group81049Props, setcheque_info_group81049Props}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_group0db8b, setcheque_info_tab_group0db8b}= useContext(TotalContext) as TotalContextProps;  
  const {cheque_info_tab_group0db8bProps, setcheque_info_tab_group0db8bProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_ist1bee3, settran_ist1bee3}= useContext(TotalContext) as TotalContextProps;  
  const {tran_ist1bee3Props, settran_ist1bee3Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_table31382, settran_table31382}= useContext(TotalContext) as TotalContextProps;  
  const {tran_table31382Props, settran_table31382Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_list0c406, setcomment_list0c406}= useContext(TotalContext) as TotalContextProps;  
  const {comment_list0c406Props, setcomment_list0c406Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_table44dab, setcomment_table44dab}= useContext(TotalContext) as TotalContextProps;  
  const {comment_table44dabProps, setcomment_table44dabProps}= useContext(TotalContext) as TotalContextProps;  
  const {validation_list36586, setvalidation_list36586}= useContext(TotalContext) as TotalContextProps;  
  const {validation_list36586Props, setvalidation_list36586Props}= useContext(TotalContext) as TotalContextProps;  
  const {validation_tablea1518, setvalidation_tablea1518}= useContext(TotalContext) as TotalContextProps;  
  const {validation_tablea1518Props, setvalidation_tablea1518Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_infoc1a60, settran_infoc1a60}= useContext(TotalContext) as TotalContextProps;  
  const {tran_infoc1a60Props, settran_infoc1a60Props}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_group1842f, settran_info_group1842f}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_group1842fProps, settran_info_group1842fProps}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_table1bad5, settran_info_table1bad5}= useContext(TotalContext) as TotalContextProps;  
  const {tran_info_table1bad5Props, settran_info_table1bad5Props}= useContext(TotalContext) as TotalContextProps;  
  const {comment_info3a34a, setcomment_info3a34a}= useContext(TotalContext) as TotalContextProps;  
  const {comment_info3a34aProps, setcomment_info3a34aProps}= useContext(TotalContext) as TotalContextProps;  
  const {cmt_info_group83d20, setcmt_info_group83d20}= useContext(TotalContext) as TotalContextProps;  
  const {cmt_info_group83d20Props, setcmt_info_group83d20Props}= useContext(TotalContext) as TotalContextProps;  
  const {cmt_info_table23e1f, setcmt_info_table23e1f}= useContext(TotalContext) as TotalContextProps;  
  const {cmt_info_table23e1fProps, setcmt_info_table23e1fProps}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info005b2, setrejected_info005b2}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info005b2Props, setrejected_info005b2Props}= useContext(TotalContext) as TotalContextProps;  
  const {reject_info89772, setreject_info89772}= useContext(TotalContext) as TotalContextProps;  
  const {reject_info89772Props, setreject_info89772Props}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_list54c06, setrejected_info_list54c06}= useContext(TotalContext) as TotalContextProps;  
  const {rejected_info_list54c06Props, setrejected_info_list54c06Props}= useContext(TotalContext) as TotalContextProps;  
  //////////////

    const handleOnLoad=async()=>{
    const current = cheque_info_grp6197e?.checkbox;
    if(current === undefined || current === null){
      setcheque_info_grp6197e((prev: any) => {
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
        "716fb03211d746ad50dace9fd5f6197e",
        "c9f13deb265debe90aee69c927da7be4"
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
  },[checkboxa7be4?.refresh])

  useEffect(()=>{
    if (cheque_info_grp6197e?.checkbox === undefined) {
      setcheque_info_grp6197e((prev: any) => ({ ...prev, checkbox: false }));
    }
  },[])


  // Re-seed the default whenever the group object is replaced (reset to {},
  // wholesale overwrite, custom code), so the default can never be clobbered.
  useEffect(()=>{
    handleOnLoad();
  },[cheque_info_grp6197e])

  const handleChange=async(checked:boolean)=>{
    
    try{
    setIsProcessing(true);
    setcheque_info_grp6197e((prev: any) => ({ ...prev, checkbox: checked }));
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
            codeStates['group']  = group56f6c;
            codeStates['setgroup'] = setgroup56f6c;
            codeStates['dynamic_button_group']  = dynamic_button_group08eab;
            codeStates['setdynamic_button_group'] = setdynamic_button_group08eab;
            codeStates['cheque_info_grp']  = cheque_info_grp6197e;
            codeStates['setcheque_info_grp'] = setcheque_info_grp6197e;
            codeStates['check_scan_group']  = check_scan_groupfd764;
            codeStates['setcheck_scan_group'] = setcheck_scan_groupfd764;
            codeStates['cheque_info_group']  = cheque_info_group81049;
            codeStates['setcheque_info_group'] = setcheque_info_group81049;
            codeStates['tran_table']  = tran_table31382;
            codeStates['settran_table'] = settran_table31382;
            codeStates['comment_table']  = comment_table44dab;
            codeStates['setcomment_table'] = setcomment_table44dab;
            codeStates['validation_table']  = validation_tablea1518;
            codeStates['setvalidation_table'] = setvalidation_tablea1518;
            codeStates['tran_info_group']  = tran_info_group1842f;
            codeStates['settran_info_group'] = settran_info_group1842f;
            codeStates['tran_info_table']  = tran_info_table1bad5;
            codeStates['settran_info_table'] = settran_info_table1bad5;
            codeStates['cmt_info_group']  = cmt_info_group83d20;
            codeStates['setcmt_info_group'] = setcmt_info_group83d20;
            codeStates['cmt_info_table']  = cmt_info_table23e1f;
            codeStates['setcmt_info_table'] = setcmt_info_table23e1f;
            codeStates['reject_info']  = reject_info89772;
            codeStates['setreject_info'] = setreject_info89772;
            codeStates['rejected_info_list']  = rejected_info_list54c06;
            codeStates['setrejected_info_list'] = setrejected_info_list54c06;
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

  if (checkboxa7be4?.isHidden) {
    return <></>;
  }
  return (
    <div 
       style={{gridColumn: `1 / 7`,gridRow: `56 / 64`, gap:``, height: `100%`, overflow: 'auto'}} >
    <Checkbox 
      className="!bg-white !text-[#651512] !font-bold !rounded-md !p-1.5"
      contentAlign={"center"}
      value={cheque_info_grp6197e?.checkbox ?? false}
      checked={cheque_info_grp6197e?.checkbox ?? false}
      disabled= {checkboxa7be4?.isDisabled ? true : false}
      content = {'Endorse'}
      onChange={handleChange}
      onBlur={handleBlur}
    />
    </div>
  )
}

export default Checkboxcheckbox;
