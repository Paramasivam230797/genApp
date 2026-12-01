

'use client'
import React, { useState,useContext,useEffect,useRef } from 'react'
import { TotalContext, TotalContextProps } from '@/app/globalContext';
import i18n from '@/app/components/i18n';
import { useGlobal } from '@/context/GlobalContext'
import { codeExecution } from '@/app/utils/codeExecution';
import { AxiosService } from '@/app/components/axiosService';
import { useInfoMsg } from "@/app/components/infoMsgHandler";
import { useRouter } from 'next/navigation'
import { DatePicker } from '@/components/DatePicker';
import { Text } from '@/components/Text';
import { Modal } from '@/components/Modal';
import { eventBus } from '@/app/eventBus';
import { getFilterProps, getRouteScreenDetails } from '@/app/utils/assemblerKeys';
import { useHandleDfdRefresh } from '@/context/dfdRefreshContext';
import { eventDecisionTable } from '@/app/utils/evaluateDecisionTable';
import decodeToken from '@/app/components/decodeToken';
import UOmapperData from '@/context/dfdmapperContolnames.json';
import { getGroupOrchestrationData, getControlOrchestrationData } from '@/app/utils/Orchestration';
import * as v from 'valibot';


const DatePickeropen_date = ({lockedData,setLockedData,checkToAdd,setCheckToAdd,refetch,setRefetch,encryptionFlagCompData,setIsProcessing,controlData}:any) => {
  const { token } = useGlobal();
  const {validateRefetch , setValidateRefetch} = useContext(TotalContext) as TotalContextProps;
  const {validate , setValidate} = useContext(TotalContext) as TotalContextProps;
  const {refresh, setRefresh} = useContext(TotalContext) as TotalContextProps;
  const {accessProfile, setAccessProfile} = useContext(TotalContext) as TotalContextProps;
  const [isRequiredData,setIsRequiredData]=useState<boolean>(false)
  const {memoryVariables, setMemoryVariables} = useContext(TotalContext) as TotalContextProps;
  const handleDfdRefresh = useHandleDfdRefresh();
  const decodedTokenObj:any = decodeToken(token);
 
  const keyset:any=i18n.keyset("language");
  const toast:any=useInfoMsg();
  const routes = useRouter();
  const encryptionFlagCont: boolean = encryptionFlagCompData.flag || false ;
  let encryptionDpd: string = "";
  encryptionDpd = encryptionDpd !=='' ? encryptionDpd: encryptionFlagCompData.dpd
  let encryptionMethod: string = "";
  encryptionMethod  = encryptionMethod !=='' ? encryptionMethod: encryptionFlagCompData.method;
  //showComponentAsPopup || showArtifactAsModal
    
  /////////////
   //another screen
  const {view_account_details_maingroupee853, setview_account_details_maingroupee853}= useContext(TotalContext) as TotalContextProps  
  const {view_account_details_maingroupee853Props, setview_account_details_maingroupee853Props}= useContext(TotalContext) as TotalContextProps  
  const {account_batch_identification_groupab61d, setaccount_batch_identification_groupab61d}= useContext(TotalContext) as TotalContextProps  
  const {account_batch_identification_groupab61dProps, setaccount_batch_identification_groupab61dProps}= useContext(TotalContext) as TotalContextProps  
  const {validation_group43a27, setvalidation_group43a27}= useContext(TotalContext) as TotalContextProps  
  const {validation_group43a27Props, setvalidation_group43a27Props}= useContext(TotalContext) as TotalContextProps  
  const {dynamic_groupc1319, setdynamic_groupc1319}= useContext(TotalContext) as TotalContextProps  
  const {dynamic_groupc1319Props, setdynamic_groupc1319Props}= useContext(TotalContext) as TotalContextProps  
  const {timeline_compliance_dates_group8109b, settimeline_compliance_dates_group8109b}= useContext(TotalContext) as TotalContextProps  
  const {timeline_compliance_dates_group8109bProps, settimeline_compliance_dates_group8109bProps}= useContext(TotalContext) as TotalContextProps  
  const {timeline_compliance_dates_textcd651, settimeline_compliance_dates_textcd651}= useContext(TotalContext) as TotalContextProps  
  const {open_datedf731, setopen_datedf731}= useContext(TotalContext) as TotalContextProps  
  const {placement_date6ad03, setplacement_date6ad03}= useContext(TotalContext) as TotalContextProps  
  const {last_pay_date19171, setlast_pay_date19171}= useContext(TotalContext) as TotalContextProps  
  const {sol_date68049, setsol_date68049}= useContext(TotalContext) as TotalContextProps  
  const {financial_ledger_balances_group3ab6e, setfinancial_ledger_balances_group3ab6e}= useContext(TotalContext) as TotalContextProps  
  const {financial_ledger_balances_group3ab6eProps, setfinancial_ledger_balances_group3ab6eProps}= useContext(TotalContext) as TotalContextProps  
  const {legal_jurisdiction_venue_group9cf8a, setlegal_jurisdiction_venue_group9cf8a}= useContext(TotalContext) as TotalContextProps  
  const {legal_jurisdiction_venue_group9cf8aProps, setlegal_jurisdiction_venue_group9cf8aProps}= useContext(TotalContext) as TotalContextProps  
  const {comments_group105ef, setcomments_group105ef}= useContext(TotalContext) as TotalContextProps  
  const {comments_group105efProps, setcomments_group105efProps}= useContext(TotalContext) as TotalContextProps  
  const {dynamicactionsf109a, setdynamicactionsf109a}= useContext(TotalContext) as TotalContextProps  
  const {dynamicactionsf109aProps, setdynamicactionsf109aProps}= useContext(TotalContext) as TotalContextProps  
  //////////////


  // Validation
  const [error, setError] = useState<string>('');
  let schemaArray :any =[];


const handleUpdate = async(date: any) => {
  try{
  //setIsProcessing(true);
  setError('')
  setValidate((pre:any)=>({...pre,viewAccountDetails_v1:{...pre?.viewAccountDetails_v1,original_balance_date:undefined}}));
  if (!date) {
    settimeline_compliance_dates_group8109b((prev: any) => ({ ...prev, original_balance_date: null }));
    return;
  }
  const now = new Date();
  const [year, month, day] = date.split('-').map(Number);
  const combined = new Date(Date.UTC(year, month - 1, day, now.getUTCHours(), now.getUTCMinutes(), now.getUTCSeconds(), now.getUTCMilliseconds()));
  const isoDate = combined.toISOString();
  settimeline_compliance_dates_group8109b((prev: any) => ({ ...prev, original_balance_date: isoDate }))
  }catch (err: any) {
    //setIsProcessing(false);
    if(typeof err == 'string')
      toast(err, 'danger');
    else
      toast(err?.response?.data?.errorDetails?.message, 'danger');
  }finally{
    //setIsProcessing(false);
  }
}



const handleBlur=async () => {
    //validation
    let code:any;
    const orchestrationData : any = getControlOrchestrationData(
        controlData,
        "5f0206a692a445059fc833e8f658109b",
        "93b5d8b0be1447b4a0cc7b4b304df731"
      );
    code=orchestrationData?.data?.code
    if (code != '') {
    let codeStates: any = {};
    codeStates['view_account_details_maingroup'] = view_account_details_maingroupee853,
    codeStates['setview_account_details_maingroup'] = setview_account_details_maingroupee853,
    codeStates['view_account_details_maingroupee853'] = view_account_details_maingroupee853Props,
    codeStates['setview_account_details_maingroupee853'] = setview_account_details_maingroupee853Props,
    codeStates['account_batch_identification_group'] = account_batch_identification_groupab61d,
    codeStates['setaccount_batch_identification_group'] = setaccount_batch_identification_groupab61d,
    codeStates['account_batch_identification_groupab61d'] = account_batch_identification_groupab61dProps,
    codeStates['setaccount_batch_identification_groupab61d'] = setaccount_batch_identification_groupab61dProps,
    codeStates['validation_group'] = validation_group43a27,
    codeStates['setvalidation_group'] = setvalidation_group43a27,
    codeStates['validation_group43a27'] = validation_group43a27Props,
    codeStates['setvalidation_group43a27'] = setvalidation_group43a27Props,
    codeStates['dynamic_group'] = dynamic_groupc1319,
    codeStates['setdynamic_group'] = setdynamic_groupc1319,
    codeStates['dynamic_groupc1319'] = dynamic_groupc1319Props,
    codeStates['setdynamic_groupc1319'] = setdynamic_groupc1319Props,
    codeStates['timeline_compliance_dates_group'] = timeline_compliance_dates_group8109b,
    codeStates['settimeline_compliance_dates_group'] = settimeline_compliance_dates_group8109b,
    codeStates['timeline_compliance_dates_group8109b'] = timeline_compliance_dates_group8109bProps,
    codeStates['settimeline_compliance_dates_group8109b'] = settimeline_compliance_dates_group8109bProps,
    codeStates['timeline_compliance_dates_text'] = timeline_compliance_dates_textcd651,
    codeStates['settimeline_compliance_dates_text'] = settimeline_compliance_dates_textcd651,
    codeStates['open_date'] = open_datedf731,
    codeStates['setopen_date'] = setopen_datedf731,
    codeStates['placement_date'] = placement_date6ad03,
    codeStates['setplacement_date'] = setplacement_date6ad03,
    codeStates['last_pay_date'] = last_pay_date19171,
    codeStates['setlast_pay_date'] = setlast_pay_date19171,
    codeStates['sol_date'] = sol_date68049,
    codeStates['setsol_date'] = setsol_date68049,
    codeStates['financial_ledger_balances_group'] = financial_ledger_balances_group3ab6e,
    codeStates['setfinancial_ledger_balances_group'] = setfinancial_ledger_balances_group3ab6e,
    codeStates['financial_ledger_balances_group3ab6e'] = financial_ledger_balances_group3ab6eProps,
    codeStates['setfinancial_ledger_balances_group3ab6e'] = setfinancial_ledger_balances_group3ab6eProps,
    codeStates['legal_jurisdiction_venue_group'] = legal_jurisdiction_venue_group9cf8a,
    codeStates['setlegal_jurisdiction_venue_group'] = setlegal_jurisdiction_venue_group9cf8a,
    codeStates['legal_jurisdiction_venue_group9cf8a'] = legal_jurisdiction_venue_group9cf8aProps,
    codeStates['setlegal_jurisdiction_venue_group9cf8a'] = setlegal_jurisdiction_venue_group9cf8aProps,
    codeStates['comments_group'] = comments_group105ef,
    codeStates['setcomments_group'] = setcomments_group105ef,
    codeStates['comments_group105ef'] = comments_group105efProps,
    codeStates['setcomments_group105ef'] = setcomments_group105efProps,
    codeStates['dynamicactions'] = dynamicactionsf109a,
    codeStates['setdynamicactions'] = setdynamicactionsf109a,
    codeStates['dynamicactionsf109a'] = dynamicactionsf109aProps,
    codeStates['setdynamicactionsf109a'] = setdynamicactionsf109aProps,
    codeStates['toast'] = toast;
    codeExecution(code,codeStates);
  }
}

useEffect(()=>{
  settimeline_compliance_dates_group8109bProps((pre:any)=>({...pre,validation:true}))
 },[open_datedf731?.refresh])

useEffect(()=>{
  handleBlur();
},[validateRefetch.value])


if (open_datedf731?.isHidden) {
  return <></>
}
return (
  <div 
  style={{gridColumn: `1 / 13`,gridRow: `9 / 21`, gap:``, height: `100%`, overflow: 'auto'}} >
    <DatePicker
      className=""
      //label={keyset("")}
      value={timeline_compliance_dates_group8109b?.original_balance_date}
      onUpdate= {handleUpdate}
      onBlur= {()=>handleBlur()} 
      required={ false }
      readOnly=  {open_datedf731?.isDisabled ? true : false}
      disabled= {open_datedf731?.isDisabled ? true : false}
      contentAlign={"center"}
      headerPosition='top'
      headerText="Account Open Date"
      dateValidation=""
      validationState={validate?.viewAccountDetails_v1?.original_balance_date ? "invalid" : undefined}
      errorMessage={error}
      />
  </div>
  )
}

export default DatePickeropen_date
